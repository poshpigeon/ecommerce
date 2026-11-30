'use server';

import { writeClient } from '@/shared/lib/sanity';
import { revalidatePath } from 'next/cache';
import { withAuth } from '@workos-inc/authkit-nextjs';
import { syncCustomerToSanity } from '@/shared/lib/customerSync';
import { sanitizeText, sanitizePhone, sanitizeIdentifier } from '@/shared/lib/sanitize';

export async function updateProfile(formData: FormData) {
  const { user } = await withAuth();
  if (!user) throw new Error('Not authenticated');

  const customer = await syncCustomerToSanity(user);
  if (!customer) throw new Error('Customer not found');

  const rawName = formData.get('name') as string;
  const rawPhone = formData.get('phone') as string;

  const name = sanitizeText(rawName, 100);
  const phone = sanitizePhone(rawPhone);

  await writeClient.patch(customer._id)
    .set({
      name: name || customer.name,
      phone: phone || customer.phone,
    })
    .commit();

  revalidatePath('/account');
  return { success: true };
}

export async function addAddress(formData: FormData) {
  const { user } = await withAuth();
  if (!user) throw new Error('Not authenticated');

  const customer = await syncCustomerToSanity(user);
  if (!customer) throw new Error('Customer not found');

  const newAddress = {
    _key: crypto.randomUUID(),
    street: sanitizeText(formData.get('street'), 250),
    city: sanitizeText(formData.get('city'), 100),
    state: sanitizeText(formData.get('state'), 100),
    zipCode: sanitizeText(formData.get('zipCode'), 20),
    country: sanitizeText(formData.get('country') || 'India', 100),
    isDefault: formData.get('isDefault') === 'on',
  };

  // If new address is default, we'd need to set others to false, but for simplicity we'll just append it for now
  await writeClient.patch(customer._id)
    .setIfMissing({ savedAddresses: [] })
    .append('savedAddresses', [newAddress])
    .commit();

  revalidatePath('/account');
  return { success: true };
}

export async function removeAddress(addressKey: string) {
  const { user } = await withAuth();
  if (!user) throw new Error('Not authenticated');

  const safeKey = sanitizeIdentifier(addressKey);
  if (!safeKey) throw new Error('Invalid address identifier');

  const customer = await syncCustomerToSanity(user);
  if (!customer) throw new Error('Customer not found');

  await writeClient.patch(customer._id)
    .unset([`savedAddresses[_key=="${safeKey}"]`])
    .commit();

  revalidatePath('/account');
  return { success: true };
}

export async function setDefaultAddress(addressKey: string) {
  const { user } = await withAuth();
  if (!user) throw new Error('Not authenticated');

  const safeKey = sanitizeIdentifier(addressKey);
  if (!safeKey) throw new Error('Invalid address identifier');

  const customer = await syncCustomerToSanity(user);
  if (!customer) throw new Error('Customer not found');

  const updatedAddresses = (customer.savedAddresses || []).map((addr: any) => ({
    ...addr,
    isDefault: addr._key === safeKey,
  }));

  await writeClient.patch(customer._id)
    .set({ savedAddresses: updatedAddresses })
    .commit();

  revalidatePath('/account');
  return { success: true };
}

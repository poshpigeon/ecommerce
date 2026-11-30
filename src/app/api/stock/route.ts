import { NextResponse } from 'next/server';
import { productService } from '@/domains/products/services/product.service';
import { rateLimit } from '@/shared/lib/rateLimit';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'anonymous';
    const limitCheck = rateLimit(ip, 'stock-query', 60, 60000);
    if (!limitCheck.success) {
      return NextResponse.json(
        { success: false, error: 'Too many requests' },
        { status: 429 }
      );
    }

    const products = await productService.getProducts();
    
    // Return formatted stock data
    const stockData = products.map(p => ({
      _id: p._id,
      name: p.name,
      stock: p.stock || p.quantity || 0,
      price: p.price,
    }));

    return NextResponse.json({
      success: true,
      stock: stockData
    });
  } catch (error) {
    console.error('Stock fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stock data' },
      { status: 500 }
    );
  }
}

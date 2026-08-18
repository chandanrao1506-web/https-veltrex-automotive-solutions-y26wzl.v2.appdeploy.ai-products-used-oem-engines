import { products } from '@/lib/data'

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')
    const make = searchParams.get('make')
    const search = searchParams.get('search')

    let filtered = products

    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category === category)
    }

    if (make && make !== 'all') {
      filtered = filtered.filter(p => p.make === make)
    }

    if (search) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.make.toLowerCase().includes(searchLower) ||
        p.model.toLowerCase().includes(searchLower)
      )
    }

    return Response.json({ success: true, data: filtered }, { status: 200 })
  } catch (error) {
    return Response.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(req) {
  try {
    const body = await req.json()
    return Response.json(
      { success: true, message: 'Product added successfully' },
      { status: 201 }
    )
  } catch (error) {
    return Response.json(
      { error: 'Failed to add product' },
      { status: 500 }
    )
  }
}

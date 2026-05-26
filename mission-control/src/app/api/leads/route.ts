import { NextResponse } from 'next/server';
import { getLeads, getLeadStats } from '@/handlers/leadsHandler';

export async function GET() {
  try {
    const leads = await getLeads();
    const stats = await getLeadStats();
    
    return NextResponse.json({
      success: true,
      leads,
      stats,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch leads'
    }, { status: 500 });
  }
}

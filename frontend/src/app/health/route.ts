import { NextResponse } from 'next/server'

/**
 * Health Check Endpoint
 * Used by ALB Target Group to verify frontend is healthy
 */
export async function GET() {
  return NextResponse.json(
    {
      status: 'healthy',
      timestamp: new Date().toISOString()
    },
    { status: 200 }
  )
}

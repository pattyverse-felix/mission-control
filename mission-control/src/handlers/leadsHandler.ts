import fs from 'fs';
import path from 'path';

interface Lead {
  id: string;
  company_name: string;
  decision_maker: string;
  email: string;
  phone: string;
  segment: string;
  status: string;
  status_label: string;
  sent_date: string;
  last_contact: string;
  response: string | null;
  notes: string;
  revenue_potential: string;
  priority: string;
  tags: string[];
}

interface LeadLog {
  email: string;
  recipient_name?: string;
  company: string;
  segment: string;
  template: string;
  sent_time: string;
  tracking_id?: string;
}

interface ResponseLog {
  email: string;
  response_text: string;
  status: string;
  next_action: string;
  sentiment?: string;
}

export async function getLeads(): Promise<Lead[]> {
  try {
    const logsDir = '/data/teams/lom/tracking';
    
    // Try to read from execution logs if they exist
    const sendLogFiles = fs.readdirSync(logsDir)
      .filter(f => f.startsWith('sends_') && f.endsWith('.json'))
      .sort()
      .reverse();
    
    const responseLogFiles = fs.readdirSync(logsDir)
      .filter(f => f.startsWith('responses_') && f.endsWith('.json'))
      .sort()
      .reverse();

    const leads: Map<string, Lead> = new Map();

    // Process send logs
    for (const file of sendLogFiles) {
      try {
        const content = fs.readFileSync(path.join(logsDir, file), 'utf-8');
        const sendData = JSON.parse(content);
        
        if (Array.isArray(sendData)) {
          sendData.forEach((log: LeadLog) => {
            const leadId = `lead_${log.email.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 20)}`;
            
            if (!leads.has(leadId)) {
              leads.set(leadId, {
                id: leadId,
                company_name: log.company,
                decision_maker: log.recipient_name || 'Contact',
                email: log.email,
                phone: '',
                segment: log.segment,
                status: 'sent',
                status_label: 'Awaiting Response',
                sent_date: log.sent_time.split('T')[0],
                last_contact: log.sent_time.split('T')[0],
                response: null,
                notes: `Template: ${log.template}`,
                revenue_potential: '$500-1K/mo (estimate)',
                priority: 'high',
                tags: [log.segment, 'sent']
              });
            }
          });
        }
      } catch (e) {
        console.warn(`Could not read send log ${file}:`, e);
      }
    }

    // Process response logs
    for (const file of responseLogFiles) {
      try {
        const content = fs.readFileSync(path.join(logsDir, file), 'utf-8');
        const responseData = JSON.parse(content);
        
        if (Array.isArray(responseData)) {
          responseData.forEach((log: ResponseLog) => {
            const leadId = `lead_${log.email.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 20)}`;
            
            if (leads.has(leadId)) {
              const lead = leads.get(leadId)!;
              lead.response = log.response_text;
              lead.status = log.status;
              lead.last_contact = new Date().toISOString().split('T')[0];
              
              // Update status label
              const statusMap: Record<string, string> = {
                'resource_requested': 'Resource Requested (Hot)',
                'resource_added': 'Resource Added (Converted)',
                'right_contact_provided': 'Right Contact Provided',
                'staff_review': 'Under Staff Review',
                'not_relevant': 'Not Relevant',
              };
              
              lead.status_label = statusMap[log.status] || 'Responding';
              lead.priority = log.status === 'resource_requested' ? 'critical' : 'high';
            }
          });
        }
      } catch (e) {
        console.warn(`Could not read response log ${file}:`, e);
      }
    }

    return Array.from(leads.values());
  } catch (e) {
    console.warn('Could not read lead logs, returning sample data:', e);
    // Return sample data if logs don't exist (pre-launch)
    return [];
  }
}

export async function addLeadNote(leadId: string, note: string): Promise<void> {
  // Implementation for adding notes to leads
  console.log(`Adding note to lead ${leadId}: ${note}`);
}

export async function updateLeadStatus(leadId: string, status: string): Promise<void> {
  // Implementation for updating lead status
  console.log(`Updating lead ${leadId} status to ${status}`);
}

export async function getLeadStats() {
  const leads = await getLeads();
  
  return {
    total: leads.length,
    by_segment: leads.reduce((acc, l) => {
      acc[l.segment] = (acc[l.segment] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    by_status: leads.reduce((acc, l) => {
      acc[l.status] = (acc[l.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    total_revenue_potential: leads.reduce((sum, l) => sum + (parseFloat(l.revenue_potential) || 0), 0),
  };
}

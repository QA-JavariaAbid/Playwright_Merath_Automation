// fetch-requirements.js - Simple script to fetch Jira requirements
import { fetchJiraTicket, displayTicketInfo } from './jira-utils.js';

const JIRA_TICKET_ID = 'TAT-3490';

// Execute the fetch
(async () => {
  try {
    const ticketData = await fetchJiraTicket(JIRA_TICKET_ID);
    const ticketInfo = displayTicketInfo(JIRA_TICKET_ID, ticketData);
    
    return {
      ticket: ticketData,
      fullDescription: ticketInfo.fullDescription,
      summary: ticketInfo.summary,
      status: ticketInfo.status,
      assignee: ticketInfo.assignee,
      priority: ticketInfo.priority
    };
  } catch (err) {
    console.error('Error:', err.message);
  }
})();
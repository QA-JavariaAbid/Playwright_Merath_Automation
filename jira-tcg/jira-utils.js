// jira-utils.js - Shared utility functions for Jira API operations

import fetch from 'node-fetch';
import { DEFAULT_CONFIG } from './jira-config.js';

/**
 * Recursively extract all text from Atlassian Document Format
 * @param {Object|Array} content - The content object from Jira API
 * @param {number} depth - Current depth for indentation
 * @returns {string} - Extracted plain text
 */
export function extractAllText(content, depth = 0) {
  let text = '';
  const indent = '  '.repeat(depth);
  
  if (!content) return text;
  
  if (Array.isArray(content)) {
    content.forEach(item => {
      text += extractAllText(item, depth);
    });
  } else if (typeof content === 'object') {
    // Handle different node types
    if (content.type === 'paragraph') {
      text += indent + extractAllText(content.content, depth) + '\n';
    } else if (content.type === 'text') {
      text += content.text || '';
    } else if (content.type === 'hardBreak') {
      text += '\n';
    } else if (content.type === 'panel') {
      text += indent + '--- PANEL ---\n';
      text += extractAllText(content.content, depth + 1);
      text += indent + '--- END PANEL ---\n';
    } else if (content.type === 'bulletList' || content.type === 'orderedList') {
      text += extractAllText(content.content, depth + 1);
    } else if (content.type === 'listItem') {
      text += indent + '• ' + extractAllText(content.content, depth).trim() + '\n';
    } else if (content.type === 'heading') {
      text += indent + '## ' + extractAllText(content.content, depth).trim() + '\n';
    } else if (content.content) {
      // Recursive for any other content types
      text += extractAllText(content.content, depth);
    }
  }
  
  return text;
}

/**
 * Fetch a Jira ticket with complete description parsing
 * @param {string} ticketId - The Jira ticket ID (e.g., 'TAT-4079')
 * @param {Object} config - Jira configuration object (optional, defaults to DEFAULT_CONFIG)
 * @returns {Object} - Ticket data with parsed description
 */
export async function fetchJiraTicket(ticketId, config = DEFAULT_CONFIG) {
  console.log(`🔗 Connecting to Jira: ${config.BASE_URL}`);
  console.log(`🎫 Fetching ticket: ${ticketId}`);
  
  const url = `${config.BASE_URL}/rest/api/3/issue/${ticketId}`;
  
  try {
    const res = await fetch(url, {
      headers: {
        'Authorization': `Basic ${Buffer.from(`${config.EMAIL}:${config.API_TOKEN}`).toString('base64')}`,
        'Accept': 'application/json',
      },
    });
    
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    
    const data = await res.json();
    
    // Extract complete description using improved parser
    const fields = data.fields || {};
    let fullDescription = 'No description available';
    
    if (fields.description && fields.description.content) {
      fullDescription = extractAllText(fields.description.content);
    }
    
    // Add the complete description to the ticket data
    data.fullDescription = fullDescription;
    
    console.log('✅ Successfully connected to Jira API');
    console.log('📄 Complete description extracted with all formatting and details');
    
    return data;
  } catch (error) {
    console.error('❌ Failed to fetch requirements from Jira:', error.message);
    throw new Error(`Requirements fetching failed: ${error.message}`);
  }
}

/**
 * Display ticket information in a formatted way
 * @param {string} ticketId - The ticket ID
 * @param {Object} ticketData - The ticket data from fetchJiraTicket
 */
export function displayTicketInfo(ticketId, ticketData) {
  const fields = ticketData.fields || {};
  const summary = fields.summary || '';
  const status = fields.status?.name || 'Unknown';
  const assignee = fields.assignee?.displayName || 'Unassigned';
  const priority = fields.priority?.name || 'Unknown';
  const fullDescription = ticketData.fullDescription || 'No description available';
  
  console.log('\n' + '='.repeat(80));
  console.log(`📋 TICKET: ${ticketId}`);
  console.log(`📝 SUMMARY: ${summary}`);
  console.log(`📊 STATUS: ${status}`);
  console.log(`👤 ASSIGNEE: ${assignee}`);
  console.log(`⚡ PRIORITY: ${priority}`);
  console.log('='.repeat(80));
  console.log('\n📋 COMPLETE DESCRIPTION:');
  console.log(fullDescription);
  console.log('\n' + '='.repeat(80));
  
  return {
    summary,
    status,
    assignee,
    priority,
    fullDescription
  };
}

/**
 * Test Jira connectivity and authentication
 * @param {Object} config - Jira configuration object
 * @returns {Object} - User data if successful
 */
export async function testJiraConnection(config = DEFAULT_CONFIG) {
  console.log(`🔗 Testing Jira connectivity: ${config.BASE_URL}`);
  
  try {
    const authTest = await fetch(`${config.BASE_URL}/rest/api/3/myself`, {
      headers: {
        'Authorization': `Basic ${Buffer.from(`${config.EMAIL}:${config.API_TOKEN}`).toString('base64')}`,
        'Accept': 'application/json',
      },
    });
    
    if (authTest.ok) {
      const userData = await authTest.json();
      console.log(`✅ Authentication successful for: ${userData.displayName} (${userData.emailAddress})`);
      return userData;
    } else {
      console.log(`❌ Authentication failed: ${authTest.status} ${authTest.statusText}`);
      throw new Error(`Authentication failed: ${authTest.status} ${authTest.statusText}`);
    }
  } catch (error) {
    console.error('❌ Error testing Jira connection:', error.message);
    throw error;
  }
}

/**
 * Fetch available projects from Jira
 * @param {Object} config - Jira configuration object
 * @returns {Array} - Array of project objects
 */
export async function fetchJiraProjects(config = DEFAULT_CONFIG) {
  console.log('\n2. Fetching available projects...');
  
  const projectsRes = await fetch(`${config.BASE_URL}/rest/api/3/project`, {
    headers: {
      'Authorization': `Basic ${Buffer.from(`${config.EMAIL}:${config.API_TOKEN}`).toString('base64')}`,
      'Accept': 'application/json',
    },
  });
  
  if (projectsRes.ok) {
    const projects = await projectsRes.json();
    console.log(`✅ Found ${projects.length} accessible projects:`);
    projects.forEach(project => {
      console.log(`   📋 ${project.key} - ${project.name}`);
    });
    return projects;
  } else {
    throw new Error(`Failed to fetch projects: ${projectsRes.status} ${projectsRes.statusText}`);
  }
}

/**
 * Search for issues in a specific project
 * @param {string} projectKey - The project key (e.g., 'TAT')
 * @param {number} maxResults - Maximum number of results to return
 * @param {Object} config - Jira configuration object
 * @returns {Array} - Array of issue objects
 */
export async function searchProjectIssues(projectKey, maxResults = 10, config = DEFAULT_CONFIG) {
  console.log(`\n4. Searching for recent ${projectKey} issues...`);
  
  const searchRes = await fetch(`${config.BASE_URL}/rest/api/3/search?jql=project=${projectKey} ORDER BY created DESC&maxResults=${maxResults}`, {
    headers: {
      'Authorization': `Basic ${Buffer.from(`${config.EMAIL}:${config.API_TOKEN}`).toString('base64')}`,
      'Accept': 'application/json',
    },
  });
  
  if (searchRes.ok) {
    const searchData = await searchRes.json();
    console.log(`✅ Found ${searchData.total} issues in ${projectKey} project. Recent issues:`);
    searchData.issues.forEach(issue => {
      console.log(`   🎫 ${issue.key} - ${issue.fields.summary}`);
    });
    return searchData.issues;
  } else {
    throw new Error(`Failed to search issues: ${searchRes.status} ${searchRes.statusText}`);
  }
}
// check-jira-access.js - Check Jira connectivity and available projects
import { JIRA_CONFIG } from './jira-config.js';
import { testJiraConnection, fetchJiraProjects, searchProjectIssues } from './jira-utils.js';

async function checkJiraAccess() {
  // Use AZM_DEV configuration for this check
  const config = JIRA_CONFIG.AZM_DEV;
  
  try {
    // Test basic connectivity
    console.log('\n1. Testing basic API connectivity...');
    await testJiraConnection(config);
    
    // Get available projects
    const projects = await fetchJiraProjects(config);
    
    // Try to find TAT project specifically
    const tatProject = projects.find(p => p.key === 'TAT');
    if (tatProject) {
      console.log(`\n3. TAT Project found: ${tatProject.name}`);
      
      // Try to search for recent issues in TAT project
      await searchProjectIssues('TAT', 10, config);
    } else {
      console.log('\n❌ TAT project not found in accessible projects');
    }
    
  } catch (error) {
    console.error('❌ Error checking Jira access:', error.message);
  }
}

// Execute the check
checkJiraAccess();

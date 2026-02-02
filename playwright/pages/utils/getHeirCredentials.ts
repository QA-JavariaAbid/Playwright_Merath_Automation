import { credentials } from "../../constants/credentails";

// Define the expected type for heir credentials
export type HeirCredential = {
  name: string;
  id: string;
  username: string;
  password: string;
};

/**
 * Matches heirs with their credentials and ensures only unprocessed heirs are returned.
 * @param processedHeirIds - A Set of IDs for heirs that have already been processed.
 * @returns An array of heir credentials with name, username, and password for unprocessed heirs.
 */
export function getHeirCredentials(processedHeirIds: Set<string>): HeirCredential[] {
  const deceasedAndHeirs = {
    deceased: {
      name: "عمر الشافعي حسن احمد",
      id: "2491289852"
    },
    heirs: [
      {
        name: "عبدالرحمن محمد عبدالله الحنيشل",
        id: "1059608891"
      },
      {
        name: "روان عبدالرحمن حمد السحيم",
        id: "1072016163"
      }
    ]
  };

  return deceasedAndHeirs.heirs
    .map(heir => {
      // Check if the heir is already processed
      if (processedHeirIds.has(heir.id)) {
        return null; // Skip already processed heirs
      }

      // Find matching credential by ID
      const matchedCredential = Object.values(credentials).find(
        (cred: any) => cred.id === heir.id
      );

      if (matchedCredential && 'username' in matchedCredential && 'password' in matchedCredential) {
        return {
          name: heir.name,
          id: heir.id,
          username: matchedCredential.username,
          password: matchedCredential.password
        };
      }

      return null; // If no match, return null
    })
    .filter((heir): heir is HeirCredential => heir !== null); // Ensure non-null values
}

// Example usage
const processedHeirIds = new Set<string>(["1059608891"]); // Add IDs of already processed heirs
const remainingHeirs = getHeirCredentials(processedHeirIds);

console.log(remainingHeirs);

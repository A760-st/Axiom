import { ModuleManifest } from './contracts.js';
import { identityAndAccessManifest } from './01-identity-access/index.js';
import { participantManagementManifest } from './02-participant-management/index.js';
import { programmeAdministrationManifest } from './03-programme-administration/index.js';
import { projectCatalogueManifest } from './04-project-catalogue/index.js';
import { applicationSelectionManifest } from './05-application-selection/index.js';
import { teamMembershipManifest } from './06-team-membership/index.js';
import { milestonesDeliverablesManifest } from './07-milestones-deliverables/index.js';
import { evaluationScoringManifest } from './08-evaluation-scoring/index.js';
import { feedbackPublicationManifest } from './09-feedback-publication/index.js';
import { communicationNotificationsManifest } from './10-communication-notifications/index.js';
import { announcementsManifest } from './11-announcements/index.js';
import { administrationOversightManifest } from './12-administration-oversight/index.js';
import { auditAccountabilityManifest } from './13-audit-accountability/index.js';
import { privacyRetentionManifest } from './14-privacy-retention/index.js';

export const allModules: readonly ModuleManifest[] = [
  identityAndAccessManifest,
  participantManagementManifest,
  programmeAdministrationManifest,
  projectCatalogueManifest,
  applicationSelectionManifest,
  teamMembershipManifest,
  milestonesDeliverablesManifest,
  evaluationScoringManifest,
  feedbackPublicationManifest,
  communicationNotificationsManifest,
  announcementsManifest,
  administrationOversightManifest,
  auditAccountabilityManifest,
  privacyRetentionManifest,
] as const;

export * from './contracts.js';

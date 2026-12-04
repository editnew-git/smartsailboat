#!/usr/bin/env node
// Local configuration report only. This command never contacts Pressly or a provider.
import { site } from '../src/lib/site.mjs';
const placeholders = Object.entries(site).filter(([key, value]) =>
  ['companyName', 'companyCode', 'siteUrl', 'githubOwner', 'githubRepo', 'slackChannel'].includes(key)
  && (!value || /example|replace|your[-_ ]|change[-_ ]?me/i.test(value))
).map(([key]) => key);
console.log(JSON.stringify({
  source: 'site.config.json',
  purpose: 'Operator setup proposal; no live resources have been created or verified.',
  placeholders,
  registration: {company: site.companyCode, name: site.companyName, hostname: new URL(site.siteUrl).hostname,
    section_label: site.sectionLabel, route_prefix: site.routePrefix},
  channelRegistry: {
    Company: site.companyName,
    'Channel Name': site.slackChannel,
    'Company Code': site.companyCode,
    'Site URL': site.siteUrl,
    'GitHub Repo': site.githubRepo,
    'GitHub Owner': site.githubOwner,
    'Active?': 'no',
    Notes: 'Activate only after the repository, deployment, protocol and publishing checks pass.',
  },
  settings: {
    Company: site.companyName,
    Boilerplate: site.description,
    'Default Contact Name': '',
    'Default Contact Email': '',
    'Default Contact Phone': '',
    'Logo Path': site.logoPath || '',
    'Site Base URL': site.siteUrl,
  },
  mediaNewsroomProposal: {
    enabled: false,
    siteUrl: site.siteUrl,
    routePrefix: site.routePrefix,
    embedProviders: ['youtube'],
  },
  publishingContract: {
    collection: 'news',
    markdownDirectory: 'src/content/news/',
    coverDirectory: 'public/images/news/',
    articleUrl: `${site.siteUrl}${site.routePrefix}{permanent-slug}/`,
    releaseAuthority: 'Registered newsroom article store (legacy desks use the Release Registry)',
    mediaAuthority: 'Pressly central media database',
  },
  manualChecks: [
    'Confirm the registered company, archive path and publishing repository.',
    'Check the GitHub branch and Dokploy application bound to the public hostname.',
    'Verify the archive navigation label and a published article on the public HTTPS origin.',
  ],
}, null, 2));

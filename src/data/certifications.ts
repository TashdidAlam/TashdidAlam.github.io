// badge = file name in src/assets/certs
const ms = 'https://learn.microsoft.com/en-us/users/tashdidalam-5188/credentials/';
const credly = 'https://www.credly.com/badges/';

export const certifications = [
  { name: 'DevOps Engineer Expert', issuer: 'Microsoft', badge: 'ms-expert.svg', url: ms + '3da53fab79303083' },
  { name: 'Solutions Architect - Associate', issuer: 'AWS', badge: 'aws.webp', url: credly + '03900b0c-ba6c-40d9-b9c5-1c8fac467a9d' },
  { name: 'Azure Administrator Associate', issuer: 'Microsoft', badge: 'ms-associate.svg', url: ms + '7c328ab7e118215e' },
  { name: 'Azure AI Engineer Associate', issuer: 'Microsoft', badge: 'ms-associate.svg', url: ms + 'ec28dfcb52f944c9' },
  { name: 'Terraform Associate (003)', issuer: 'HashiCorp', badge: 'terraform.webp', url: credly + '97da834a-4f60-40e2-8f27-470516497c27' },
  { name: 'Generative AI Leader', issuer: 'Google Cloud', badge: 'google.webp', url: credly + 'd4728f6e-c70c-4f48-b38b-11ae2308eaf4' },
  { name: 'GitHub Foundations', issuer: 'GitHub', badge: 'github.webp', url: credly + 'c087e973-f3bb-4845-a6b8-428847556fb7' },
];

export const learning = ['AWS Solutions Architect - Professional', 'Certified Kubernetes Administrator (CKA)'];

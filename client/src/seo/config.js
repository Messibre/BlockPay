export const SITE_URL = "https://block-pay-six.vercel.app";
export const SITE_NAME = "BlockPay";
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export const DEFAULT_KEYWORDS =
  "BlockPay, MessiBre, MessiBre21, Meseret Birhanu, Meseret Birhanu Nigus, Cardano, ADA, freelance escrow, blockchain escrow, smart contract escrow, decentralized freelance marketplace, crypto payments, web3 freelance, Cardano wallet";

const PRIVATE = { robots: "noindex, nofollow, noarchive" };

export const STATIC_ROUTES = {
  "/": {
    title: "BlockPay - Decentralized Freelance Escrow on Cardano | MessiBre",
    description:
      "BlockPay is a decentralized freelance escrow platform on Cardano. Post jobs, hire freelancers and get paid in ADA through secure smart contract escrow. Built by Meseret Birhanu Nigus (MessiBre).",
  },
  "/jobs": {
    title: "Browse Freelance Jobs Paid in ADA | BlockPay",
    description:
      "Find open freelance jobs on BlockPay and get paid in ADA through Cardano smart contract escrow. Submit proposals and work with confidence.",
  },
  "/login": {
    title: "Log in | BlockPay",
    description:
      "Log in to BlockPay to manage your jobs, proposals and Cardano escrow contracts.",
  },
  "/register": {
    title: "Create your BlockPay account | Freelance Escrow on Cardano",
    description:
      "Join BlockPay as a client or freelancer and start using secure Cardano smart contract escrow for freelance work.",
  },
  "/jobs/post": { title: "Post a Job | BlockPay", ...PRIVATE },
  "/dashboard": { title: "Dashboard | BlockPay", ...PRIVATE },
  "/dashboard/client": { title: "Client Dashboard | BlockPay", ...PRIVATE },
  "/dashboard/freelancer": { title: "Freelancer Dashboard | BlockPay", ...PRIVATE },
  "/contracts": { title: "My Contracts | BlockPay", ...PRIVATE },
  "/proposals": { title: "My Proposals | BlockPay", ...PRIVATE },
  "/freelancers": { title: "Freelancers | BlockPay", ...PRIVATE },
  "/payments": { title: "Payments | BlockPay", ...PRIVATE },
};

export function resolveRouteSeo(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  if (STATIC_ROUTES[path]) {
    return { path, ...STATIC_ROUTES[path] };
  }

  if (/^\/jobs\/[^/]+$/.test(path)) {
    return null;
  }

  if (/^\/jobs\/[^/]+\/(apply|manage)$/.test(path)) {
    return { path, title: "Job | BlockPay", ...PRIVATE };
  }

  if (/^\/contracts\/[^/]+$/.test(path)) {
    return { path, title: "Contract | BlockPay", ...PRIVATE };
  }

  return {
    path,
    title: "Page not found | BlockPay",
    description: "The page you are looking for does not exist on BlockPay.",
    robots: "noindex, follow",
  };
}

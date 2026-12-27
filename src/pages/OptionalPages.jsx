import { Link } from 'react-router-dom';
import { FileText, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export function BlogPage() {
  return (
    <div className="bg-[#08080A] text-[#F4F4F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-600/10 border border-red-600/30 text-red-400 mx-auto">
          <FileText className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Blog</h1>
        <p className="text-[#A1A1AA] max-w-md mx-auto">
          Writing and notes will be published here soon. You can enable this page in navigation anytime from Admin → Settings.
        </p>
        <div className="pt-2">
          <Link
            to="/technical/research"
            className="inline-flex items-center gap-1.5 text-sm font-mono font-medium text-red-400 hover:text-red-300"
          >
            ./view_public_research <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ResumePage() {
  const { profile } = useSiteData();
  return (
    <div className="bg-[#08080A] text-[#F4F4F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
        <h1 className="text-3xl font-bold tracking-tight text-white">Resume — {profile.full_name}</h1>
        <p className="text-[#A1A1AA] max-w-lg mx-auto font-mono text-sm">
          {profile.headline}
        </p>
        {profile.resume_url ? (
          <a
            href={profile.resume_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] text-white font-mono text-sm font-semibold hover:bg-[#EF4444]"
          >
            ./download_resume <ArrowRight className="h-4 w-4" />
          </a>
        ) : (
          <p className="text-sm font-mono text-[#A1A1AA]">
            No resume file linked yet. Add a resume URL in Admin → Founder to display it here.
          </p>
        )}
      </div>
    </div>
  );
}

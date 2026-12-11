import { Suspense } from "react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ProfileSlugPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div>Loading profile page...</div>}>
      <ProfileContent params={params} />
    </Suspense>
  );
}

async function ProfileContent({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "edit") {
    return <div>Edit Profile Page</div>;
  }

  if (slug === "change-password") {
    return <div>Change Password Page</div>;
  }

  return <div>Page Not Found</div>;
}
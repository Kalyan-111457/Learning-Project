import { Suspense } from "react";

type Params = Promise<{ courseId: string }>;

// Reading route params is runtime data, so it must be inside <Suspense>
// when cacheComponents is enabled (otherwise the build fails to prerender).
async function CourseDetail({ params }: { params: Params }) {
  const { courseId } = await params;
  return <h1>Course {courseId}</h1>;
}

export default function CourseDetailPage({ params }: { params: Params }) {
  return (
    <div>
      <Suspense fallback={<p>Loading course...</p>}>
        <CourseDetail params={params} />
      </Suspense>
    </div>
  );
}

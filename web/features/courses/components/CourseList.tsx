import { Course } from "@/types/Course";

interface Props {
    courses: Course[];
    onEdit: (data: Course) => Promise<void>;
    ondelete: (id: number) => void,
    onpublish: (id: number) => void
}


export default function CourseList({ courses, onEdit, ondelete, onpublish }: Props) {

    if (courses.length === 0) {
        return (
            <div className="rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
                <h2 className="text-xl font-semibold text-gray-800">
                    No courses created
                </h2>

                <p className="mt-2 text-gray-500">
                    Create your first course to get started.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
                <div
                    key={course.id}
                    className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                    {/* Thumbnail */}
                    <div className="h-48 bg-gray-100">
                        {course.thumbnail ? (
                            <img
                                src={course.thumbnail}
                                alt={course.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center text-gray-400">
                                No Thumbnail
                            </div>
                        )}
                    </div>

                    {/* Course Details */}
                    <div className="p-5">
                        <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                                {course.level}
                            </span>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-medium ${course.isPublished
                                    ? "bg-green-100 text-green-700"
                                    : "bg-yellow-100 text-yellow-700"
                                    }`}
                            >
                                {course.isPublished ? "Published" : "Draft"}
                            </span>
                        </div>

                        <h2 className="text-xl font-semibold text-gray-900">
                            {course.title}
                        </h2>

                        <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm text-gray-500">
                            {course.description || "No description provided."}
                        </p>

                        {/* Actions */}
                        <div className="mt-5 flex flex-wrap gap-2">
                            <button
                                onClick={() => onEdit(course)}
                                className="rounded-lg bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800 hover:bg-amber-200"
                            >
                                Edit
                            </button>

                            {!course.isPublished && (
                                <button
                                    onClick={() => onpublish(course.id!)}
                                    className="rounded-lg bg-green-100 px-3 py-2 text-sm font-medium text-green-800 hover:bg-green-200"
                                >
                                    Publish
                                </button>
                            )}

                            <button
                                onClick={() => ondelete(course.id!)}
                                className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );


}
import { useState, useEffect, FormEvent } from "react";
import { Course } from "@/types/Course";


interface CourseDetails {
    title: string,
    description: string,
    thumbnail: string,
    level: string,
}

interface CourseFormProps {
    course: Course | null;
    onSubmit: (data: Course) => Promise<void>;
    onCancel: () => void;
}


export default function CourseForm({ course, onSubmit, onCancel }: CourseFormProps) {

    const [formData, setformData] = useState<CourseDetails>({
        title: "",
        description: "",
        thumbnail: "",
        level: ""
    })


    const handlechange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        e.preventDefault();

        const { name, value } = e.target;

        setformData((prev) => ({
            ...prev,
            [name]: value
        }))
    }


    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!formData.title.trim()) return;

        const payload: Course = {
            ...(course?.id ? { id: course.id } : {}),
            ...formData,
            title: formData.title.trim(),
            description: formData.description.trim(),
            thumbnail: formData.thumbnail.trim(),
            isPublished: false
        };

        try {
            setsumiting(true);
            await onSubmit(payload);
        } finally {
            setsumiting(false);
        }
    };



    const [submiting, setsumiting] = useState<boolean>(false);





    return (
        <form onSubmit={handleSubmit}>

            <div>

                <label>
                    title
                </label>

                <input
                    type="text"
                    placeholder="Enter the title of course"
                    value={formData.title}
                    onChange={handlechange}
                    required
                    maxLength={200}
                    name="title"
                />


            </div>


            <div>
                <label>Desciprtion</label>
                <textarea name="description" placeholder="Enter the description" value={formData.description} onChange={handlechange} required rows={4} />
            </div>


            <div>
                <label>thumbali</label>
                <input
                    type="url"
                    name="thumbnail"
                    required
                    value={formData.thumbnail}
                    onChange={handlechange}
                    placeholder="https://example.com/image.jpg"

                />

                {formData.thumbnail &&

                    <img

                        src={formData.thumbnail}
                        alt="no image is found"
                    />


                }

            </div>

            <div>
                <label>Course Level</label>

                <select

                    name="level"
                    value={formData.level}
                    onChange={handlechange}

                >
                    <>

                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </>
                </select>
            </div>


            <div>

                <button

                    type="button"
                    disabled={submiting}

                >
                    Cancel

                </button>



                <button
                    type="submit"
                    disabled={submiting || !formData.title.trim()}
                    className="rounded-lg bg-indigo-600 px-5 py-3 text-white disabled:opacity-50"
                >
                    {submiting
                        ? "Saving..."
                        : course
                            ? "Update Course"
                            : "Create Course"}
                </button>


            </div>







        </form>
    )


}
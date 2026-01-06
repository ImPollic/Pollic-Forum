"use client"
import { useState } from "react"
import styles from "./posts.module.css"
import { useRouter } from "next/navigation"

export default function PostForm () {
    const router = useRouter();
    const [text, setText] = useState("")
    const [title, setTitle] = useState("")
    const [loading, setLoading] = useState(false)
    const [wantsType, setWantsType] = useState(false)

    async function handleSubmit (e: any) {
        e.preventDefault()
        try {
            setLoading(true)

            const formData = new FormData()
            formData.append("authorid", "123abc")
            formData.append("title", title)
            formData.append("text", text)

            const res = await fetch("/api/posts/create", {
                method: "POST",
                body: formData
            })

            if (res.ok) {
                setTitle("")
                setText("")
                router.refresh();
            }

        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    if (!wantsType) {
        return <section className={styles.wants}>
            <p>Do you also want to share your opinion? Click here if so</p>
            <button className={styles.wantsbutton} onClick={() => {
                setWantsType(true);
            }}>Write</button>
        </section>
    }

    return (
        <section className={styles.postFormSection}>
            <button className={styles.postFormSectionOut} onClick={() => {
                if (!loading) {
                    setWantsType(false);
                }
            }}>x</button>
            <h2 className={styles.postFormTitle}>Please share a comment down below</h2>

            <form className={styles.postForm} onSubmit={handleSubmit}>
                <input
                    className={styles.postInput}
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Title"
                    required
                />

                <textarea
                    className={styles.postTextarea}
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Write your post..."
                    required
                />

                <button
                    className={styles.postButton}
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Posting..." : "Post"}
                </button>
            </form>
        </section>
    )
}

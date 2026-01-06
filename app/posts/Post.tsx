//@ts-nocheck
"use client"

import { useState } from "react";
import styles from "./posts.module.css"
import { ThumbsDown, ThumbsUp, Trash } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Post ({
    id,
    title,
    description,
    author_name,
    author_picture,
    upvotes,
    downvotes,
    category_name,
}) {
    const [loading, setLoading] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const router = useRouter();


    async function del () {
        try {
            setLoading(true);
            const formData = new FormData ();
            formData.append("id", id);

            const res = await fetch ("/api/posts/delete", { method: 'DELETE', body: formData});
            if (!res.ok) throw new Error ();

            unfocus();
            router.refresh();

        } catch (e) {
            throw new Error ()
        } finally {
            setLoading(false);
        }
    }

    function focus () {
        document.body.style.overflow = "hidden"
        document.documentElement.style.overflow = "hidden"
        setIsFocused(true);
    }
    function unfocus () {
        document.body.style.overflow = ""
        document.documentElement.style.overflow = ""
        setIsFocused(false);
    }


    return <>
        <article className={styles.post} onClick={() => {
            focus();
        }}>
            <header className={styles.postHeader}>
                <img src={author_picture} className={styles.avatar} />
                <span className={styles.author}>{author_name}</span>
                <p className={styles.category}>{ category_name }</p>
            </header>

            <h2 className={styles.title}>{title}</h2>
            <p className={styles.description}>{description}</p>

            <footer className={styles.footer}>

                <span className={styles.votes}>{upvotes}</span>

                <ThumbsUp size={20}/>
                <span className={styles.votes}>{downvotes}</span>
                <ThumbsDown size={20}/>
               
            </footer>
        </article>

        {
            (isFocused) ? <>
                <article className={styles.bigScreen} onClick={() => {
                    if (!loading) {
                        unfocus()
                    }
                }}>
                    <article className={styles.focuPost}  onClick={(e) => e.stopPropagation()}>
                        <header className={styles.focuHeader}>
                            <img src={author_picture} className={styles.focuAvatar} />
                            <span className={styles.focuAuthor}>{author_name}</span>
                            <span className={styles.focuCategory}>{category_name}</span>
                        </header>

                        <h2 className={styles.focuTitle}>{title}</h2>

                        <div className={styles.focuContent}>
                            <p>{description}</p>
                        </div>

                        <footer className={styles.focuFooter}>
                            <ThumbsUp size={22} style={{ cursor: 'pointer'}}/>
                            <ThumbsDown size={22} style={{ cursor: 'pointer'}}/>
                            <Trash size={22} 
                            
                                style={{ 
                                    cursor: !loading ? "pointer" : "",
                                    opacity: !loading ? 1 : 0.5
                                
                                }} 
                                onClick={() => {
                                    if (!loading) {
                                        del()
                                    }
                                }}/>
                        </footer>
                    </article>
                </article>
            </> : null
        }
   </>
}

//@ts-nocheck

import styles from "./posts.module.css"
import PostForm from "./PostForm"
import Post from "./Post"
import db from "@/lib/db"

import { ThumbsUp, ThumbsDown } from "lucide-react"
export const dynamic = "force-dynamic"
export default async function PostsPage () {

    const query = `
        SELECT
            p.id,
            p.title,
            p.description,
            a.name AS author_name,
            a.profile_picture AS author_picture,
            c.name AS category_name,
            COALESCE(SUM(CASE WHEN v.vote_type = 'up' THEN 1 ELSE 0 END), 0) AS upvotes,
            COALESCE(SUM(CASE WHEN v.vote_type = 'down' THEN 1 ELSE 0 END), 0) AS downvotes
        FROM forum_Post p
        JOIN forum_Account a ON a.id = p.author_id
        JOIN forum_Category c ON c.id = p.category_id
        LEFT JOIN forum_Vote v ON v.post_id = p.id
        GROUP BY
            p.id,
            p.title,
            p.description,
            a.name,
            a.profile_picture,
            c.name
        ORDER BY p.created_at DESC

    `

    const { rows: postsArr } = await db.query(query)

    return (
        <main className={styles.postspage}>
            <h1 className={styles.nunito}>Check out some of our community posts :) </h1>
            <PostForm/>

            <div className={styles.postscroll}>
                {postsArr.map(post => (
                    <Post key={post.id} {...post} />
                ))}
            </div>
        </main>
    )
}

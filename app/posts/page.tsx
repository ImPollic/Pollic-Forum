"use client"

import styles from "./posts.module.css"
import { useState, useEffect } from "react"

export default function PostsPage () {
    return (<>
        <main className={`${styles.postspage}`}>
            <h1 className={`${styles.nunito}`}>Check Out Some of our Posts!</h1>
        </main>
    
    </>)
}
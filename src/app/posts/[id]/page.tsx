"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  content: string;
};

export default function Home() {

    const [post, setPost] = useState<Post | null>(null);
    const params = useParams<{ id: string | string[] }>();
    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

    useEffect(() => {
        if (!id) return;
        fetch(`http://localhost:8080/api/v1/posts/${id}`)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setPost(data);
            });
    }, [id]);

    return (
        <>
            {post === null
                ? <div>로딩중..</div>
                : <div className="flex flex-col gap-8 items-center">
                    <h1>{id}번 글 상세페이지</h1>
                    <div>
                        <h1>{post.title}</h1>
                        <div>{post.content}</div>
                    </div>
                </div>
            }
        </>
    )
}
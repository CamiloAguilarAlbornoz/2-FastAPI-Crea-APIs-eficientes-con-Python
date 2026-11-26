import { postApi } from "../../api/postApi";
import type { Post } from "../../interfaces/post.interface";
import type { PostResponse } from "../../interfaces/posts.response";

interface Options {
    page?: number | string;
    search?: string;
    tags?: string[]
}

const url_backend = import.meta.env.VITE_API_URL

export const getPostsAction = async ({page, search}: Options): Promise<PostResponse> => {

    const { data } = await postApi.get<PostResponse>('/posts', {
        params: {
            per_page: 9,
            page,
            search
        }
    })
    const posts: Post[] = data.items
    posts.map(post => {
        post.image_url = post.image_url ? `${url_backend}${post.image_url}` : undefined
    })
    return {...data, items: posts}
}

export const getPostByTagsAction = async ({tags} : Options): Promise<Post[]> => {

    const {data} = await postApi.get<Post[]>('/posts/by-tags', {
        params: {
            tags
        },
        paramsSerializer: {
            indexes: null
        }
    })
    const posts: Post[] = data
    posts.map(post => {
        post.image_url = post.image_url ? `${url_backend}${post.image_url}` : undefined
    })
    return posts
}
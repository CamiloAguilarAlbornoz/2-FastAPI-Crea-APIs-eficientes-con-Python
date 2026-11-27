import { postApi } from "../../api/postApi";
import type { Post } from "../../interfaces/post.interface";
import { sleep } from "../pages/post/ui/sleep";

export const create_update_post = async (postLike: Partial<Post>): Promise<Post> => {
  
    const formData = new FormData();
    
    formData.append('title', postLike.title ?? '');
    formData.append('content', postLike.content ?? '');

    // Enviar cada etiqueta como un campo independiente
    postLike.tags?.forEach((tag) => {
        formData.append('tags', tag.name_tag);
    });

    if (postLike.file) {
        formData.append('image', postLike.file);
    } else {
        formData.append('remove_image', 'true')
    }

    await sleep(1500)

    const {data} = postLike.id_post
    ? await postApi.put(`/posts/${postLike.id_post}`, formData)
    : await postApi.post('/posts', formData)

    return data
}

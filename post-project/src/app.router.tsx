import { createBrowserRouter, Navigate } from "react-router";
import { lazy } from "react";
import { HomePage } from "./posts/pages/home/HomePage";
import { PostPage } from "./posts/pages/post/PostPage";
import { DeletePost } from "./posts/pages/message/DeletePost";
import { TagsPage } from "./posts/pages/tags/TagsPage";
import { CreatePost } from "./posts/pages/new_post/CreatePost";
import { LoginPage } from "./auth/login/LoginPage";
import { AuthenticatedRoutes, NotAuthenticatedRoutes } from "./components/routes/ProtectedRoutes";

const PostLayout = lazy(() => import('./posts/layouts/PostLayout'))
const AutnLayout = lazy(() => import('./auth/layout/AutnLayout'))

export const appRouter = createBrowserRouter([
    {
        path: '/',
        element: <PostLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'post/:id_post',
                element: <PostPage />
            },
            {
                path: 'post/delete/:id_post',
                element: <AuthenticatedRoutes>
                    <DeletePost />
                </AuthenticatedRoutes>
            },
            {
                path: 'navigate-by-tags',
                element: <TagsPage />
            },
            {
                path: 'new',
                element: <AuthenticatedRoutes>
                    <CreatePost />
                </AuthenticatedRoutes>
            },
            {
                path: ':id_post/edit',
                element: <AuthenticatedRoutes>
                    <CreatePost />
                </AuthenticatedRoutes>
            }
        ]
    },
    {
        path: '/autn',
        element: <AutnLayout />,
        children: [
            {
                path: 'login',
                element: <NotAuthenticatedRoutes>
                    <LoginPage />
                </NotAuthenticatedRoutes>
            },
        ]
    },
    {
        path: '*',
        element: <Navigate to='/'/>
    }
])
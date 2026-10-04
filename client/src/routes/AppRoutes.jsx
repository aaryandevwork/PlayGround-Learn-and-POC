import {createBrowserRouter, RouterProvider} from "react-router"
import HomePage from "../pages/HomePage"
import PythonEditorPage from "../pages/PythonEditorPage"
import SqlEditorPage from "../pages/SqlEditorPage"

const AppRoutes = () => {

    const router = createBrowserRouter([
        {
            path : "/",
            element : <HomePage />
        },
        {
            path : "/python",
            element : <PythonEditorPage />
        },
        {
            path : "/sql",
            element : <SqlEditorPage />
        }
    ])

    return <RouterProvider router={router} />
}

export default AppRoutes;
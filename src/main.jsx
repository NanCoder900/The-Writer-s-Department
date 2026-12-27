import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom"
import { Toaster } from "react-hot-toast"
import App from './App.jsx'
import { registerSW } from "virtual:pwa-register"
import ErrorPage from "./error-page"
import './styles/index.css'
import FormSubmitted from './components/Contact/FormSubmitted.jsx'
import { AuthProvider } from './contexts/AuthContext.jsx'
import Login from './components/Auth/Login.jsx'
import SignUp from './components/Auth/SignUp.jsx'
import CreateProfile from './components/Auth/CreateProfile.jsx'
import VerifyEmail from './components/Auth/VerifyEmail.jsx'
import MainApp from './components/App/MainApp.jsx'
import Create from './components/Create/Create.jsx'
import Write from './components/Create/Write.jsx'
import ViewPost from './components/App/ViewPost.jsx'
import EditProfile from './components/Auth/EditProfile.jsx'
import Contact from './components/Contact/Contact.jsx'
import About from './components/About/About.jsx'
import Dashboard from './components/App/Dashboard.jsx'
import NotFound from './components/NotFound.jsx'
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css"; // Import default styles
import { requestForToken } from './firebase.js'
import Layout from './components/Layout.jsx'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children:
      [{
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/form-sent-successfully",
        element: <FormSubmitted />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/login",
        element: <Login />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/signup",
        element: <SignUp />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/verify-email",
        element: <VerifyEmail />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/create-profile",
        element: <CreateProfile />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/edit-profile",
        element: <EditProfile />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/app",
        element: <MainApp />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/contact-me",
        element: <Contact />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/about",
        element: <About />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/create",
        element: <Create />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/write",
        element: <Write />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/view-post",
        element: <ViewPost />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/view-post/:postId",
        element: <ViewPost />,
        errorElement: <ErrorPage />,
      },
      {
        path: "/view-profile",
        element: <Dashboard />,
        errorElement: <ErrorPage />,
      },
      {
        path: "*",
        element: <NotFound />,
        errorElement: <ErrorPage />,
      }]
  }
])

const Main = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null)

  useEffect(() => {
    const updateSW = registerSW({
      immediate: true, // register right away
      onNeedRefresh() {
        confirmAlert({
          title: 'Update Available',
          message: 'A new version of the app is available. Do you want to update now?',
          buttons: [
            {
              label: 'Yes, update',
              onClick: () => updateSW(true)
            },
            {
              label: 'Later',
              onClick: () => { } // Do nothing
            }
          ]
        });
      },
      onOfflineReady() {
        console.log('PWA is ready to work offline');
      },
    });
  }, []);

  useEffect(() => {
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    })
  }, [])

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('PWA installed')
        } else {
          console.log('PWA installation dismissed')
        }
        setDeferredPrompt(null)
      })
    }
  }
  useEffect(() => {
    navigator.serviceWorker.ready
      .then((registration) => {
        console.log("✅ Service worker ready:", registration);
        requestForToken(registration).then((token) => {
          console.log("📲 FCM Token:", token);
        });
      })
      .catch((err) => {
        console.error("❌ Service worker not ready", err);
      });
  }, []);



  return (
    <>
      <button
        onClick={handleInstallClick}
        hidden={!deferredPrompt}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "#9494cf",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "10px 16px",
          cursor: "pointer",
          zIndex: 10000
        }}
      >
        Install App
      </button>

      <AuthProvider>
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            style: {
              background: "#333",
              color: "#fff",
              zIndex: 9999,
            },
            success: {
              style: {
                background: "#2ecc71",
                color: "#fff",
              },
            },
            error: {
              style: {
                background: "#e74c3c",
                color: "#fff",
              },
            },
          }}
        />

        <RouterProvider router={router} />
      </AuthProvider>
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
)

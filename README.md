How to create a Dynamic Route
1: Create a [username].js inside a users folder
2: create a default function that returns whatever name you put into the browser path.
3: Make a default router function:

export default function User() {
    return (
        <h1>This is user: </h1>
    )
}

4: Get the dynamic route query using the useRouter() module and Change the 
Browser path to show the user you want to use.  Localhost:3000/users/jack

import { useRouter } from "next/router"

export default function User(){
        const router = useRouter() 
        console.log(router)
    return (
        <h1>this is user: </h1>
    )
}
Search the Inspect and look for the user's name, which you find under query.

5: Change the console.log to look at query:
import { useRouter } from "next/router"

export default function User(){
        const router = useRouter() 
        console.log(router.query)  *inspect should show 'jack'(=router.query)
    return (
        <h1>this is user: </h1>
    )
}
Now you know the property of jack = username

import { useRouter } from "next/router"

export default function User(){
        const router = useRouter() 
        console.log(router.query)
        const {username} = router.query
    return (
        <h1>this is user: {username} </h1>
    )
}
Now the HTML renders this is user: jack (or whatever name you use in the browser path)
import React, { useEffect } from 'react'
import appwriteServices from "../appwrite/config";
import { container, postcard } from '../components';
function AllPosts() {
    const [posts, setposts] = useState([])
    useEffect(() => {},[])
    appwriteServices.getPosts([]).then((posts) => {
        if(posts){
            setposts(posts.documents)
        }
    })
  return (
    <div className='w-full py-8'>
        <container>
            <div className='flex flex-wrap'>
                {posts.map((post) => (
                    <div key={post.$id} className='p-2 w1/4'>
                        <postcard post={post}/>
                        </div>
                ))}
            </div>
        </container>
    </div>
  )
}

export default AllPosts
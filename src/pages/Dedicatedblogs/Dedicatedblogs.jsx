import './Dedicatedblogs.css';
import Banner from '../../Components/Banner/Banner';
import { useState, useEffect } from 'react';
import blogs from '../../Components/Utils/MockData';
import { useParams } from 'react-router-dom';

function Dedicatedblogs() {
    const { id } = useParams();
    const [blogID, setBlogID] = useState(null);

    useEffect(() => {
        if (id) {
            setBlogID(Number(id));
        }
    }, [id]);

    const blogToDisplay = blogs.find(blog => blog.id === blogID);

    return (
        <>
            <Banner />

            {blogToDisplay ? (
                <>
                    <h1>{blogToDisplay.title}</h1>
                    <h6>{blogToDisplay.category}</h6>
                    <p>{blogToDisplay.content}</p>
                </>
            ) : (
                <p>Loading blog...</p>
            )}
        </>
    );
}

export default Dedicatedblogs;
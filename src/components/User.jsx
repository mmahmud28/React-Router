import React from 'react';
import { useLoaderData } from 'react-router';

const User = () => {
    const {userData} = useLoaderData;
    console.log(userData);
    
    return (
        <div>
            
        </div>
    );
};

export default User;
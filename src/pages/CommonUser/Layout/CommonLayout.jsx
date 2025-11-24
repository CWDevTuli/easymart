import React from 'react';
import Nabvar from '../../../components/CommonUsers/Shared/Nabvar';
import { Outlet } from 'react-router';

const CommonLayout = () => {
    return (
        <div>
            <Nabvar/>
            <Outlet/>
        </div>
    );
};

export default CommonLayout;
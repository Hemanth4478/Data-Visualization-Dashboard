import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import Filters from "../components/Filters";
import Charts from "../components/Charts";
import DataTable from "../components/DataTable";
import Loading from "../components/Loading";
import NoData from "../components/NoData";
import api from "../services/api";

function Dashboard() {

    const [filteredData, setFilteredData] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function loadData() {

            try {

                const response = await api.get("/api/data");

                setFilteredData(response.data);

            }

            catch(error){

                console.log(error);

            }

            finally{

                setLoading(false);

            }

        }

        loadData();

    }, []);

    if(loading){

        return <Loading />;

    }
    if(filteredData.length===0){
    return <NoData />;

    }
    return(

        <>
            <Navbar />
            <DashboardCards
                data={filteredData}
            />
            <Filters
                setFilteredData={setFilteredData}
            />
            <Charts
                data={filteredData}
            />
            <DataTable
                data={filteredData}
            />
        </>
    );

}

export default Dashboard;
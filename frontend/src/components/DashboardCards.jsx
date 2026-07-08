import "../styles/DashboardCards.css";

function DashboardCards({ data }) {

    const totalRecords = data.length;

    const totalCountries = new Set(
        data
            .map((item) => item.country)
            .filter((country) => country)
    ).size;

    const totalTopics = new Set(
        data
            .map((item) => item.topic)
            .filter((topic) => topic)
    ).size;

    const totalRegions = new Set(
        data
            .map((item) => item.region)
            .filter((region) => region)
    ).size;

    return (

        <div className="dashboard-cards">

            <div className="card">

                <h3>Total Records</h3>

                <h1>{totalRecords}</h1>

            </div>

            <div className="card">

                <h3>Countries</h3>

                <h1>{totalCountries}</h1>

            </div>

            <div className="card">

                <h3>Topics</h3>

                <h1>{totalTopics}</h1>

            </div>

            <div className="card">

                <h3>Regions</h3>

                <h1>{totalRegions}</h1>

            </div>

        </div>

    );

}

export default DashboardCards;
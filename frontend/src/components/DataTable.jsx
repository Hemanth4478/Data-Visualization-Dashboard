import "../styles/DataTable.css";
function DataTable({ data }) {

    return (

        <div className="table-container">

            <h2>Recent Records</h2>

            <table>

                <thead>

                    <tr>

                        <th>Title</th>
                        <th>Country</th>
                        <th>Sector</th>
                        <th>Region</th>
                        <th>Intensity</th>

                    </tr>
                </thead>
                <tbody>

                    {data.slice(0,20).map((item,index)=>(

                        <tr key={index}>
                            <td>{item.title}</td>
                            <td>{item.country}</td>
                            <td>{item.sector}</td>
                            <td>{item.region}</td>
                            <td>{item.intensity}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default DataTable;
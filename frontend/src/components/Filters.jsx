import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Filters.css";

function Filters({ setFilteredData }) {


    const [filters, setFilters] = useState({});

    const [selectedFilters, setSelectedFilters] = useState({
        country: "",
        topic: "",
        region: "",
        sector: "",
        source: "",
        city: "",
        end_year: ""
    });


    useEffect(() => {

        async function fetchFilters() {

            try {

                const response = await api.get("/api/filters");

                setFilters(response.data);

            } catch (error) {

                console.log(error);

            }

        }

        fetchFilters();

    }, []);


    function renderOptions(data) {

        return data?.map((item) => (

            <option
                key={item}
                value={item}
            >
                {item}
            </option>

        ));

    }

    function handleChange(field, value) {

        setSelectedFilters((prev) => ({
            ...prev,
            [field]: value
        }));

    }


    async function applyFilters() {

    try {

        const payload = {
            ...selectedFilters,
            end_year:
                selectedFilters.end_year === ""
                    ? null
                    : Number(selectedFilters.end_year)
        };

        console.log(payload);

        const response = await api.post(
            "/api/filter",
            payload
        );

        setFilteredData(response.data);

    } catch (error) {

        console.log(error);

    }

    }

    return (

        <div className="filters">

            <h2>Filters</h2>

            {/* Country */}

            <select
                value={selectedFilters.country}
                onChange={(e) =>
                    handleChange("country", e.target.value)
                }
            >
                <option value="">Select Country</option>
                {renderOptions(filters.countries)}
            </select>

            {/* Topic */}

            <select
                value={selectedFilters.topic}
                onChange={(e) =>
                    handleChange("topic", e.target.value)
                }
            >
                <option value="">Select Topic</option>
                {renderOptions(filters.topics)}
            </select>

            {/* Region */}

            <select
                value={selectedFilters.region}
                onChange={(e) =>
                    handleChange("region", e.target.value)
                }
            >
                <option value="">Select Region</option>
                {renderOptions(filters.regions)}
            </select>

            {/* Sector */}

            <select
                value={selectedFilters.sector}
                onChange={(e) =>
                    handleChange("sector", e.target.value)
                }
            >
                <option value="">Select Sector</option>
                {renderOptions(filters.sectors)}
            </select>

            {/* Source */}

            <select
                value={selectedFilters.source}
                onChange={(e) =>
                    handleChange("source", e.target.value)
                }
            >
                <option value="">Select Source</option>
                {renderOptions(filters.sources)}
            </select>

            {/* City */}

            <select
                value={selectedFilters.city}
                onChange={(e) =>
                    handleChange("city", e.target.value)
                }
            >
                <option value="">Select City</option>
                {renderOptions(filters.cities)}
            </select>

            {/* End Year */}

            <select
                value={selectedFilters.end_year}
                onChange={(e) =>
                    handleChange("end_year", e.target.value)
                }
            >
                <option value="">Select End Year</option>
                {renderOptions(filters.end_years)}
            </select>

            <button onClick={applyFilters}>
                Apply Filters
            </button>

        </div>

    );

}

export default Filters;
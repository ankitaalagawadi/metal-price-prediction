const PredictionTable = ({ predictions, labels, metal }) => {

    if (!predictions || predictions.length === 0) return null;

    return (
        <div className="mt-8">

            <h2 className="text-xl font-semibold mb-3">
                {metal.toUpperCase()} Price Forecast
            </h2>

            <table className="w-full border border-gray-300">

                <thead className="bg-gray-200">
                    <tr>
                        <th className="p-2 border">Date</th>
                        <th className="p-2 border">Predicted Price</th>
                    </tr>
                </thead>

                <tbody>
                    {predictions.map((price, index) => (
                        <tr key={index} className="text-center">
                            <td className="p-2 border">
                                {labels[index]}
                            </td>
                            <td className="p-2 border">
                                ₹{" "}
                                {price.toLocaleString("en-IN", {
                                    minimumFractionDigits: 2
                                })}
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
};

export default PredictionTable;

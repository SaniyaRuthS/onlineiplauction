
export default function BidTable({ bids }){
  return (
    <table className="w-full text-sm border mt-4">
      <thead className="bg-slate-100">
        <tr>
          <th className="p-2">Step</th>
          <th>Team</th>
          <th>Bid Amount</th>
        </tr>
      </thead>
      <tbody>
        {bids.map((b,i)=>(
          <tr key={i} className="text-center border-t">
            <td className="p-2">{i+1}</td>
            <td className="font-semibold">{b.team}</td>
            <td>₹{(b.amount/100000).toFixed(1)} Cr</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

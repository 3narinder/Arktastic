/* This example requires Tailwind CSS v2.0+ */

export const Table = ({ titles, children }) => {
  return (
    <div className="flex flex-col">
      <div className="-my-2 overflow-x-auto lg:-mx-6">
        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
          <div className=" overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-zinc-50 reuseable-table-header">
                <tr>
                  {titles.map((title) => (
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-zinc-500 capitalize tracking-wider"
                    >
                      {title}
                    </th>
                  ))}

                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">Edit</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">{children}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// if(statusFields.includes(key)){
//     <>
//     <h1>hello</h1>
//     </>
//     console.log(typeof(value))
//     console.log(key)

// {
//                         //Logic based of Titles
//                     Object.entries(person).slice(0,4).map(([key, value]) => {
//                       return (
//                           <>
//                           {statusFields.includes(key) ? (
//                                      <td className="px-6 py-4 whitespace-nowrap">
//                                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
//                                      {typeof(value) != "boolean" ? value : (value ? "true" : "false")}
//                                      </span>
//                                    </td>
//                             )
//                             :(
//                             <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">
//                             {value}
//                             </td>
//                             )
//                         }

//                         </>
//                         )
//                       })}

import ReactPaginate from "react-paginate";

const PaginateComponenet = ReactPaginate.default ?? ReactPaginate;



export default function PaginatedItems({ itemsPerPage, total, setPage }) {
    const pageCount =
      itemsPerPage > 0 ? Math.ceil(total / itemsPerPage) : 0;

  return (
    <>
      <nav
        className="mt-5 flex w-full justify-center px-2"
        aria-label="Pagination"
      >
        <PaginateComponenet
        onPageChange = {(e) => setPage(e.selected + 1)} 
          breakLabel="..."
          breakClassName="flex"
          breakLinkClassName="flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-semibold text-slate-400 sm:h-10 sm:min-w-10"
          nextLabel={
            <span className="flex items-center gap-1.5">
              <span className="hidden sm:inline">Next</span>
              <span aria-hidden="true">&#8594;</span>
            </span>
          }
          previousLabel={
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true">&#8592;</span>
              <span className="hidden sm:inline">Previous</span>
            </span>
          }
        //   onPageChange={handlePageClick}
          pageRangeDisplayed={3} ///////////////////////////////////////
          marginPagesDisplayed={1} ///////////////////////////////////
          pageCount={pageCount}  /////////////////////////////////////
          renderOnZeroPageCount={null}  
          containerClassName="m-0 flex max-w-full list-none flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm sm:gap-1.5 sm:p-2"
          pageClassName="flex"
          pageLinkClassName="flex h-9 min-w-9 items-center justify-center rounded-lg border border-transparent px-2 text-sm font-semibold text-slate-600 transition duration-200 hover:border-sky-100 hover:bg-sky-50 hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/30 sm:h-10 sm:min-w-10 sm:px-3"
          activeClassName="[&>a]:border-sky-500 [&>a]:bg-sky-500 [&>a]:text-white [&>a]:shadow-md [&>a]:shadow-sky-500/20 [&>a]:hover:border-sky-600 [&>a]:hover:bg-sky-600 [&>a]:hover:text-white"
          previousClassName="flex"
          previousLinkClassName="flex h-9 items-center justify-center rounded-lg border border-transparent px-2 text-sm font-semibold text-slate-600 transition duration-200 hover:border-sky-100 hover:bg-sky-50 hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/30 sm:h-10 sm:px-3"
          nextClassName="flex"
          nextLinkClassName="flex h-9 items-center justify-center rounded-lg border border-transparent px-2 text-sm font-semibold text-slate-600 transition duration-200 hover:border-sky-100 hover:bg-sky-50 hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500/30 sm:h-10 sm:px-3"
          disabledClassName="cursor-not-allowed"
          disabledLinkClassName="pointer-events-none opacity-40"
        />
      </nav>
    </>
  );
}

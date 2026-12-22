import {
  faMagnifyingGlass,
  faPenToSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import PaginatedItems from "./pagination/Pagination";
import { useState, useEffect, useMemo } from "react";
import { Axios } from "../../Api/axios";
import TransformDate from "../../helpers/TransformDate";

const ROLE_LABELS = {
  1995: "admin",
  2001: "User",
  1996: "Writer",
  1999: "Product Manger",
};

const ROLE_BADGE_CLASSES = {
  1995: "table-role-admin",
  2001: "table-role-user",
  1996: "table-role-writer",
  1999: "table-role-manager",
};

export default function TableShow(props) {
  const {
    header,
    data,
    loading,
    api,
    search: searchKey = "title",
    delete: onDelete,
    setPage,
    limit,
    total,
    currentUser,
  } = props;

  const currentUserName = currentUser?.name ?? "";

  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const trimmedSearch = search.trim();
  const showWhichData = trimmedSearch.length > 0 ? filteredData : data;
  const isTableLoading = Boolean(loading || isSearching);

  useEffect(() => {
    if (trimmedSearch.length === 0) {
      setFilteredData([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const controller = new AbortController();
    const debounce = setTimeout(() => {
      Axios.post(
        `${api}/search`,
        { [searchKey]: trimmedSearch },
        { signal: controller.signal }
      )
        .then((res) => setFilteredData(res.data))
        .catch((err) => {
          if (err?.code !== "ERR_CANCELED") {
            console.error(err);
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            setIsSearching(false);
          }
        });
    }, 800);

    return () => {
      clearTimeout(debounce);
      controller.abort();
    };
  }, [trimmedSearch, api, searchKey]);

  const headerShow = useMemo(
    () =>
      header.map((item) => (
        <th key={item.key} className="data-table-th">
          {item.name}
        </th>
      )),
    [header]
  );

  const dataShow = useMemo(
    () =>
      showWhichData.map((item, key) => (
        <tr key={item.id ?? key} className="data-table-row">
          <td className="data-table-td-id">
            <span className="table-id-pill">#{item.id}</span>
          </td>
          {header.map((item2, key2) => {
            const cellValue = item[item2.key];
            let content;

            if (item2.key === "image") {
              content = (
                <img
                  src={cellValue}
                  alt={item.title || item.name || "item"}
                  loading="lazy"
                  decoding="async"
                  className="table-thumb"
                />
              );
            } else if (item2.key === "images") {
              content = (
                <div className="table-media-group">
                  {Array.isArray(cellValue) &&
                    cellValue.map((img, imageIndex) => (
                      <img
                        key={img.id ?? `${item.id}-${imageIndex}`}
                        src={img.image}
                        alt="product img"
                        loading="lazy"
                        decoding="async"
                        className="table-thumb"
                      />
                    ))}
                </div>
              );
            } else if (
              item2.key === "created_at" ||
              item2.key === "updated_at"
            ) {
              content = (
                <span className="table-date-text">
                  {TransformDate(cellValue)}
                </span>
              );
            } else if (ROLE_LABELS[cellValue]) {
              content = (
                <span
                  className={`table-role-badge ${ROLE_BADGE_CLASSES[cellValue]}`}
                >
                  {ROLE_LABELS[cellValue]}
                </span>
              );
            } else {
              content = cellValue;
            }

            return (
              <td key={item2.key ?? key2} className="data-table-td">
                {content}
                {currentUserName && cellValue === currentUserName && (
                  <span className="table-you-badge">(You)</span>
                )}
              </td>
            );
          })}
          <td className="data-table-td">
            <div className="table-actions">
              <Link
                to={`${item.id}`}
                className="table-action-btn table-action-edit"
                aria-label="Edit"
              >
                <FontAwesomeIcon icon={faPenToSquare} />
              </Link>
              {currentUserName !== item.name && (
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  className="table-action-btn table-action-delete"
                  aria-label="Delete"
                >
                  <FontAwesomeIcon icon={faTrash} />
                </button>
              )}
            </div>
          </td>
        </tr>
      )),
    [showWhichData, header, currentUserName, onDelete]
  );

  const skeletonRows = useMemo(() => {
    const rowCount = limit > 0 ? limit : 5;
    return Array.from({ length: rowCount }, (_, rowIndex) => (
      <tr key={`skeleton-${rowIndex}`} className="table-skeleton-row" aria-hidden="true">
        <td className="data-table-td-id">
          <span className="table-skeleton-pill" />
        </td>
        {header.map((item2, colIndex) => (
          <td key={item2.key ?? colIndex} className="data-table-td">
            {item2.key === "image" || item2.key === "images" ? (
              <div className="table-media-group">
                <div className="table-skeleton-thumb" />
              </div>
            ) : item2.key === "role" ? (
              <span className="table-skeleton-badge" />
            ) : item2.key === "created_at" || item2.key === "updated_at" ? (
              <span className="table-skeleton-bar-sm" />
            ) : (
              <span className="table-skeleton-bar" />
            )}
          </td>
        ))}
        <td className="data-table-td">
          <div className="table-actions">
            <span className="table-skeleton-action" />
            <span className="table-skeleton-action" />
          </div>
        </td>
      </tr>
    ));
  }, [header, limit]);

  return (
    <div className="table-wrapper">
      <div className="table-card">
        <div className="table-toolbar">
          <div className="table-search-wrap">
            <span className="table-search-icon" aria-hidden="true">
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </span>
            <input
              type="search"
              placeholder="search"
              aria-label="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="table-search-input"
            />
          </div>
        </div>

        <div className="table-scroll-wrap">
          <table className="data-table" aria-busy={isTableLoading}>
            <thead className="data-table-head">
              <tr>
                <th className="data-table-th">id</th>
                {headerShow}
                <th className="data-table-th-action">Action</th>
              </tr>
            </thead>
            <tbody className="data-table-body">
              {isTableLoading ? skeletonRows : dataShow}
            </tbody>
          </table>
        </div>
      </div>

      <div className="table-pagination-wrap">
        <PaginatedItems setPage={setPage} itemsPerPage={limit} total={total} />
      </div>
    </div>
  );
}

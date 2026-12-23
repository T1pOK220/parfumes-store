import "./Catalog.css"
import ParfumeItem from "../../components/ParfumeItem/ParfumeItem";
import { useState } from "react";
import ParfumeFilters from "../../components/ParfumeFilters/ParfumeFilters";
import PageTitle from "../../components/PageTitle/PageTitle";
import {useParfumes} from "../../hooks/useParfumes"
import { type FilterSchema,defaultFilters } from "../../schemas/filter.schema";
import { useMemo } from "react";
import {useFilterParfume} from "../../hooks/useParfumes" 
function Catalog (){
    const [sort, setSort] = useState("popular");
    // const {data,isLoading}=useParfumes();
    const [filters, setFilters] = useState<FilterSchema>(defaultFilters);
    const { data,isLoading} = useFilterParfume(filters);
    const sortedPerfumes = useMemo(() => {
        if (!data) return [];
        const perfumes = [...data];
        switch (sort) {
            case "price-asc":
                return perfumes.sort((a, b) => a.price - b.price);
            case "price-desc":
                return perfumes.sort((a, b) => b.price - a.price);
            case "name":
                return perfumes.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return perfumes;
        }
        }, [data, sort]);
  return (
  isLoading ? (
    <div className="loading_box">
      <p className="loading">Завантаження...</p>
    </div>
  ) : (
    <div className="catalog">
      <PageTitle path="Головна / Каталог" title="Каталог парфумів" />

      <div className="parfume_gallery">
        <div>
          <ParfumeFilters onApply={setFilters} />
        </div>

        <div className="gallery">
          <div className="nav_parfume_gallery">
            <p>
              Знайдено {sortedPerfumes?.length} 
              {sortedPerfumes && sortedPerfumes.length > 10 ? " ароматів" : " ароматів"}
            </p>

            <label className="sort">
              Сортування
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                 <option value="name">За назвою</option>
                <option value="price-asc">Спочатку дешевші</option>
                <option value="price-desc">Спочатку дорожчі</option>
              </select>
            </label>
          </div>

          {sortedPerfumes && sortedPerfumes.length > 0 ? (
            <div className="parfume_sheet">
              {sortedPerfumes.slice(0, 9).map((p) => (
                <ParfumeItem
                id={p.id}
                  key={p.id}
                  name={p.name}
                  brand={p.brand}
                  price={p.price}
                  imageUrl={p.image_url}
                  isFavorites={false}
                />
              ))}
            </div>
          ) : (<div className="loading_box">
            <p className="loading">Парфуми не знайдено</p>
          </div>
          )}
        </div>
      </div>
    </div>
  )
);}
export default Catalog;
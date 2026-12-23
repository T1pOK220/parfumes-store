import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParfumes } from "../../hooks/useParfumes";
import {
  filterSchema,
  defaultFilters,
  type FilterSchema,
} from "../../schemas/filter.schema";
import "./ParfumeFilters.css";

type Props = {
  onApply: (filters: FilterSchema) => void;
};

const toNumber = (v: unknown) => (v === "" || v == null ? null : Number(v));

const genders = [
  { value: "female", label: "Жіночі" },
  { value: "male", label: "Чоловічі" },
  { value: "unisex", label: "Унісекс" },
];

function ParfumeFilters({ onApply }: Props) {
  const { register, handleSubmit } = useForm<FilterSchema>({
    resolver: zodResolver(filterSchema),
    defaultValues: defaultFilters,
  });

  const { data } = useParfumes();

  const brands = [...new Set(data?.map((p) => p.brand))];
  const categories = [
    ...new Set(
      data?.map((p) => p.category).filter((c): c is string => Boolean(c))
    ),
  ];

  return (
    <form
      className="parfume_filters"
      onSubmit={handleSubmit(onApply, (errors) => console.log(errors))}
    >
      <div className="option_box">
        <h3>Стать</h3>
        <ul>
          {genders.map((g) => (
            <li key={g.value}>
              <label>
                <input type="checkbox" value={g.value} {...register("gender")} />{" "}
                {g.label}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="option_box">
        <h3>Бренд</h3>
        <ul>
          {brands.map((b) => (
            <li key={b}>
              <label>
                <input type="checkbox" value={b} {...register("brand")} /> {b}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="option_box">
        <h3>Категорії</h3>
        <ul>
          {categories.map((c) => (
            <li key={c}>
              <label>
                <input type="checkbox" value={c} {...register("category")} /> {c}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div className="option_box">
        <h3>Ціна, ₴</h3>
        <div className="price_inputs">
          <input
            type="number"
            placeholder="Від"
            className="price_input"
            {...register("min_price", { setValueAs: toNumber })}
          />
          <input
            type="number"
            placeholder="До"
            className="price_input"
            {...register("max_price", { setValueAs: toNumber })}
          />
        </div>
      </div>

      <button className="apply_btn" type="submit">Застосувати</button>
    </form>
  );
}

export default ParfumeFilters;
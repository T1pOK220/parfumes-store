import {
  createParfume,
  deleteParfume,
  getAllParfumes,
  updateParfume,
  getPafumeById,
  getUniqueValue,
  getFiltredParfumes
} from "../../service/parfumeService.js";

export const getAllParfumesController = async (req, res) => {
  const parfumes = await getAllParfumes();
  res.status(200).json({ items:parfumes,message:"Отримано усіпшно" });
};

export const createParfumeController = async (req, res) => {
  const parfume = await createParfume(req.body);
  res.status(201).json({parfume,message:"Парфум успішно створено"});
};

export const updateParfumeController = async (req, res) => {
  const parfume = await updateParfume(req.params.id, req.body);
  res.status(200).json({ parfume,message:"Парфум успішно оновлено" });
};

export const deleteParfumeController = async (req, res) => {
  const parfume = await deleteParfume(req.params.id);
  res.status(200).json({ parfume,message:"Парфум успішно видалено" });
};
export const getParfumeController = async (req, res) => {
  const parfume = await getPafumeById(req.params.id);
  res.status(200).json({parfume});
}
export const getFilterController = async (req,res)=>{
  console.log(req.query);
  const filters = await getFiltredParfumes(req.query);
  res.status(200).json({items:filters});
}
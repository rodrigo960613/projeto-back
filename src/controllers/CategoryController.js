const Category = require("../../models/Category");

function gerarSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

class CategoryController {
  async index(req, res) {
    try {
      const categories = await Category.findAll();
      return res.json(categories);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar categorias" });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;

      const category = await Category.findByPk(id);

      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      return res.json(category);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar categoria" });
    }
  }

  async store(req, res) {
    try {
      const { name } = req.body;

      const slug = gerarSlug(name);

      const category = await Category.create({
        name,
        slug,
      });

      return res.status(201).json(category);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar categoria" });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, enabled } = req.body;

      const category = await Category.findByPk(id);

      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      await category.update({
        name,
        enabled,
      });

      return res.json(category);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar categoria" });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;

      const category = await Category.findByPk(id);

      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      await category.destroy();

      return res.status(204).send();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar categoria" });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, slug } = req.body;

      const category = await Category.findByPk(id);

      if (!category) {
        return res.status(404).json({ error: "Categoria não encontrada" });
      }

      await category.update({
        name,
        slug,
      });

      return res.json(category);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar categoria" });
    }
  }
}

module.exports = new CategoryController();

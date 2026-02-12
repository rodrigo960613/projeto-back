const ProductImage = require("../../models/ProductImage");

module.exports = {
  async index(req, res) {
    try {
      const { id } = req.params;

      const images = await ProductImage.findAll({
        where: { product_id: id },
      });

      return res.json(images);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar imagens" });
    }
  },

  async store(req, res) {
    try {
      const { id } = req.params;
      const { path, enabled } = req.body;

      if (!path) {
        return res.status(400).json({ error: "Path da imagem é obrigatório" });
      }

      const image = await ProductImage.create({
        product_id: id,
        path,
        enabled,
      });

      return res.status(201).json(image);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar imagem" });
    }
  },

    async update(req, res) {
    try {
      const { id } = req.params;
      const { path, enabled } = req.body;

      const image = await ProductImage.findByPk(id);

      if (!image) {
        return res.status(404).json({ error: "Imagem não encontrada" });
      }

      await image.update({
        path,
        enabled,
      });

      return res.json(image);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar imagem" });
    }
  },

  async delete(req, res) {
    try {
      const { productId, imageId } = req.params;

      const image = await ProductImage.findOne({
        where: {
          id: imageId,
          product_id: productId,
        },
      });

      if (!image) {
        return res.status(404).json({ error: "Imagem não encontrada" });
      }

      await image.destroy();

      return res.status(204).send();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao deletar imagem" });
    }
  },


};

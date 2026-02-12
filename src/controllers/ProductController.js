const Product = require("../../models/Product");

function gerarSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

class ProductController {
  async index(req, res) {
    try {
      const products = await Product.findAll();
      return res.json(products);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao listar produtos" });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;

      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
      }

      return res.json(product);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar produto" });
    }
  }

  async store(req, res) {
    try {
      const { name, description, price, price_with_discount, enabled } =
        req.body;

      const slug = gerarSlug(name);

      const product = await Product.create({
        name,
        slug,
        description,
        price,
        price_with_discount: price_with_discount || null,
        enabled,
      });

      return res.status(201).json(product);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar produto" });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, description, price, price_with_discount, enabled } =
        req.body;

      const product = await Product.findByPk(id);

      if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
      }

      await product.update({
        name,
        description,
        price,
        price_with_discount,
        enabled,
      });

      return res.json(product);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar produto" });
    }
  }

  async delete(req, res) {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    await product.destroy();

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao deletar produto' });
  }
}

}

module.exports = new ProductController();

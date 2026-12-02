// Classe nó para a árvore
class TreeNode {
  name: string // Nome do arquivo
  is_directory: boolean // Se é ou não um diretório
  children: TreeNode[] // Lista dos nós filhos

  constructor(name: string, is_directory: boolean) {
    this.name = name
    this.is_directory = is_directory
    this.children = []
  }

  insert(segments: string[]): void {
    // caso base: não há mais segmentos → return
    if (segments.length == 0) return

    // 1. pega o primeiro segmento da lista de segmentos
    const first_segment = segments.shift()!

    // 2. procura em this.children um filho com nome igual ao primeiro segmento
    let child = this.children.find((c) => c.name === first_segment) // devolve o segmento se achar ou undefined

    // 3. se não achou: é arquivo ou diretório? > cria com new TreeNode(...) e adicione em this.children
    if (child === undefined) {
      child = new TreeNode(first_segment, segments.length > 0)

      this.children.push(child)
    }

    // 4. chama insert passando o resto dos segmentos (recursão)
    child.insert(segments)
  }
}

export { TreeNode }

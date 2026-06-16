import trimesh
import numpy as np

def create_burger():
    # Buns as flattened spheres
    bun_top = trimesh.creation.icosphere(subdivisions=2, radius=0.5)
    bun_top.apply_scale([1, 0.3, 1])
    bun_top.apply_translation([0, 0.4, 0])
    
    patty = trimesh.creation.cylinder(radius=0.45, height=0.1)
    
    bun_bottom = trimesh.creation.icosphere(subdivisions=2, radius=0.5)
    bun_bottom.apply_scale([1, 0.3, 1])
    bun_bottom.apply_translation([0, -0.4, 0])
    
    burger = trimesh.util.concatenate([bun_top, patty, bun_bottom])
    return burger

def create_pizza():
    # A simple wedge for pizza slice
    pizza = trimesh.creation.cylinder(radius=0.5, height=0.05)
    # This is a full pizza, lets just cut it or keep it simple
    return pizza

def create_cola():
    # Cylinder for the bottle
    cola = trimesh.creation.cylinder(radius=0.2, height=0.7)
    return cola

if __name__ == "__main__":
    burger = create_burger()
    burger.export('burger.glb')
    
    pizza = create_pizza()
    pizza.export('pizza.glb')
    
    cola = create_cola()
    cola.export('cola.glb')
    
    print("Assets created: burger.glb, pizza.glb, cola.glb")

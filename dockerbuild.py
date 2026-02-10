import subprocess
image_name = "webapp-server"
container_name = "web-container"
port_mapping = "80:80"


def run_command(command):
    print(f"Running command: {command}")
    result = subprocess.run(command, shell=True, check=False)
    
def remove_container():
    print("Checking for existing container and removing container...")
    run_command(f"docker ps -a -q --filter name={container_name} | grep -q . && docker rm -f {container_name} || echo 'No existing container to remove.'")
    print("------------------ List of all containers----------------------")
    run_command(f"docker ps -a")

def remove_image():
    print("Checking for existing image and removing image...")
    run_command(f"docker images -q {image_name} | grep -q . && docker rmi -f {image_name} || echo 'No existing image to remove.'")

def build_image():
    run_command(f"docker build -t {image_name} .")

def run_container():
    run_command(f"docker run -d --name {container_name} -p {port_mapping} {image_name}")
    run_command(f"docker ps")

if __name__ == "__main__":
    remove_container()
    remove_image()
    build_image()
    run_container()

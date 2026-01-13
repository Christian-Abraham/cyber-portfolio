        // Mobile menu toggle
        document.getElementById('mobile-menu').addEventListener('click', function() {
            document.getElementById('nav-links').classList.toggle('active');
        });
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                document.getElementById('nav-links').classList.remove('active');
            });
        });
        
        // Terminal typing effect
        document.addEventListener('DOMContentLoaded', function() {
            const commands = [
                "cat about_me.txt",
                "ls -la projects/",
                "nmap -sV target.com",
                "python exploit.py --target test",
                "whoami"
            ];
            
            let currentCommand = 0;
            const commandElement = document.querySelector('.terminal-line:last-child .command');
            const cursor = document.querySelector('.cursor');
            
            function typeCommand() {
                if (currentCommand < commands.length) {
                    let cmd = commands[currentCommand];
                    let i = 0;
                    
                    commandElement.textContent = "";
                    
                    function typeChar() {
                        if (i < cmd.length) {
                            commandElement.textContent += cmd.charAt(i);
                            i++;
                            setTimeout(typeChar, 100);
                        } else {
                            setTimeout(() => {
                                // Simulate command execution
                                setTimeout(() => {
                                    currentCommand++;
                                    if (currentCommand >= commands.length) {
                                        currentCommand = 0;
                                    }
                                    setTimeout(typeCommand, 1000);
                                }, 1500);
                            }, 500);
                        }
                    }
                    
                    typeChar();
                }
            }
            
            // Start typing effect after a delay
            setTimeout(typeCommand, 2000);
        });
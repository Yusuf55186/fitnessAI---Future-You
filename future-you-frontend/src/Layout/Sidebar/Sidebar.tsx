import { GameMenuItem } from "../../GameMenuItem/GameMenu"
import { GameMenuGroup } from "../../GameMenuItem/GameMenuGroup";

type Props = {
    activePath: string;
}
export const Sidebar = ({activePath}:Props) => {
    
    const sideBarSections = [
        {
            title:"Overview",
            items:[
                {
                label:"Dashboard",
                href:"/dashboard"
                }
                
            ]
        },
        {
            title:"Training",
            items:[
                {
                label:"exercises",
                href:"/workout-sessions",
                },
                {
                    label:"Workout History",
                    href:"/history"
                },
                
                
            ]
        },
        {
            title:"Progress",
            items:[
                
                {
                    label:"Personal Record",
                    href:"/personal-record"
                },
                {
                    label:"Statistics",
                    href:"/statistics",
                    subtitle:""

                    
                },
            ]
        },
        {
                    title:"Community",
                    items:[
                        {
                        label:"Futurize",
                        href:"/posts",
                        subtitle:"Deel je fitnessprogressie, stel vragen en praat met andere sporters."
                        }
                    
                    ]
                }
    ]
    return (
    <aside className="app-shell-sidebar">

        <nav className="app-shell-sidebar-nav">
            {sideBarSections.map(section => {
                if (section.items.length === 0) {
                    return null;
                }

                if (section.items.length === 1) {
                    const item = section.items[0];

                    return (
                        <GameMenuItem
                            key={item.href}
                            label={item.label}
                            href={item.href}
                            isActive={activePath === item.href}
                        />
                    );
                }

                return (
                    <GameMenuGroup
                        key={section.title}
                        title={section.title}
                        items={section.items}
                        activePath={activePath}
                    />
                );
            })}
        </nav>
    </aside>
)
}
#include<iostream>
#include<string>
using namespace std;
int main()
{
    system("cls");
    string code;
    bool hasLetter = false;
    bool hasDigit = false;
    cout<<"------------------------write c++ code here---------------------------\n\n\n";
    getline(cin,code);

    size_t start = code.find("<<");
    size_t end = code.find(";");
    string exp = code.substr(start + 2,end-start-2);

    if(exp.front() == '"' && exp.back() == '"')
    {
        cout<<exp.substr(1,exp.size()-2);
        return 0;
    }

    for(char ch:exp)
    {
        if(isalpha(ch))
            hasLetter = true;

        if(isdigit(ch))
            hasDigit = true;
    }

    int n = exp.size();
    if(hasLetter)
    {
        cout<<exp;
    }
    else
    {
        if(hasDigit == true && hasLetter == false)
        {
            char optr = '\0';
            for(char ch:exp)
            {
                if(ch == '+' || ch == '-' || ch == '/' || ch == '*')
                {
                    optr = ch;
                    break;
                }
            }

            if(optr == '+')
            {
                size_t pos = exp.find('+');
                int num1 = stoi(exp.substr(0,pos));
                int num2 = stoi(exp.substr(pos+1));

                cout<< num1+num2 << endl;
            }
            else if(optr == '-')
            {
                size_t pos = exp.find('-');
                int num1 = stoi(exp.substr(0,pos));
                int num2 = stoi(exp.substr(pos+1));

                cout << num1-num2 << endl;
            }
            else if(optr == '/')
            {
                size_t pos = exp.find('/');
                int num1 = stoi(exp.substr(0,pos));
                int num2 = stoi(exp.substr(pos+1));

                cout << num1/num2 << endl;
            }
            else if(optr == '*')
            {
                size_t pos = exp.find('*');
                int num1 = stoi(exp.substr(0,pos));
                int num2 = stoi(exp.substr(pos+1));

                cout << num1*num2 << endl;
            }
            else {
                cout<<"Invalid input!!!!\n";
            }
        }
    }
    

return 0;
}
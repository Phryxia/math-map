# Nesbitt 부등식

# 개요

**Nesbitt 부등식(Nesbitt's inequality)** 은 양의 실수 $a,b,c$ 에 대해 각 수를 나머지 두 수의 합으로 나눈 세 분수의 합이 $3/2$ 이상이라는 부등식이다[^1]. 세 사람이 일을 나눌 때 각자의 몫을 나머지 두 사람의 몫과 견준 비율을 더하면, 몫이 아무리 고르지 않아도 그 합이 $3/2$ 아래로 내려가지 않는다. $a=1,b=2,c=3$ 이면 합이 $\frac15+\frac24+\frac33=1.7$ 이고, 세 수가 같을 때 합이 $3/2$ 로 가장 작다[^1]. 증명은 분수의 합을 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)이나 [재배열 부등식](rearrangement-inequality.md)으로 분모가 사라지는 꼴과 견주는 것이다.

# 직관

$a=b=c$ 이면 세 분수가 모두 $\frac12$ 이라 합이 $\frac32$ 다. 한 수를 키우면 그 수의 분수는 커지고 나머지 두 분수는 작아진다. $a=1,b=1,c=2$ 에서는 $\frac13+\frac13+1=\frac53$ 이라, 커진 분수가 작아진 두 분수보다 더 많이 늘었다.

분수 $\frac a{b+c}$ 는 분모가 분자와 겹치지 않아서, 분자가 클수록 분모가 작다. 큰 분자가 작은 분모와 짝지어지는 이 엇갈림이 합을 끌어올린다. 재배열 부등식은 같은 순서로 짝지은 곱의 합이 가장 크다는 정리이므로, 이 짝짓기를 다른 짝짓기와 견주면 하한이 나온다.

# 정의

양의 실수 $a,b,c$ 에 대해 다음이 **Nesbitt 부등식** 이고, 등호는 $a=b=c$ 일 때만 성립한다[^1].

$$
\frac a{b+c}+\frac b{c+a}+\frac c{a+b}\ge\frac32
$$

개요의 $a=1,b=2,c=3$ 에서 왼쪽은 $1.7$ 이고 $1.7\ge 1.5$ 다.

왼쪽에는 위로의 한계가 없다[^1]. $a=t,b=c=1$ 이면 왼쪽이 $\frac t2+\frac2{t+1}$ 이라 $t\to\infty$ 에서 한없이 커진다.

# 성질

## Cauchy–Schwarz 증명

분수마다 분자와 분모에 분자를 곱하면 다음과 같다.

$$
\frac a{b+c}+\frac b{c+a}+\frac c{a+b}=\frac{a^2}{a(b+c)}+\frac{b^2}{b(c+a)}+\frac{c^2}{c(a+b)}
$$

Cauchy–Schwarz 부등식에서 나오는 $\sum x\_i^2/y\_i\ge(\sum x\_i)^2/\sum y\_i$ 를 쓰면, 분모의 합이 $2(ab+bc+ca)$ 이므로 다음이 나온다.

$$
\frac a{b+c}+\frac b{c+a}+\frac c{a+b}\ge\frac{(a+b+c)^2}{2(ab+bc+ca)}
$$

다음 항등식에서 $(a+b+c)^2\ge 3(ab+bc+ca)$ 이므로 오른쪽은 $\frac32$ 이상이다.

$$
(a+b+c)^2-3(ab+bc+ca)=\frac12\bigl((a-b)^2+(b-c)^2+(c-a)^2\bigr)
$$

두 부등식의 등호가 모두 $a=b=c$ 일 때 성립한다.

## 재배열 증명

$a\ge b\ge c$ 로 두어도 된다. 그러면 분모가 다음 순서이므로 수열 $(a,b,c)$ 와 분모의 역수 수열이 같은 순서로 줄어든다.

$$
b+c\le c+a\le a+b,\qquad\frac1{b+c}\ge\frac1{c+a}\ge\frac1{a+b}
$$

재배열 부등식으로, 둘째 수열을 그대로 두고 첫째 수열을 한 칸과 두 칸 돌린 짝짓기는 원래 짝짓기보다 합이 크지 않다.

$$
S\ge\frac b{b+c}+\frac c{c+a}+\frac a{a+b},\qquad S\ge\frac c{b+c}+\frac a{c+a}+\frac b{a+b}
$$

여기서 $S$ 는 왼쪽의 합이다. 두 부등식을 더하면 오른쪽에서 분모가 같은 분수끼리 모여 분자와 분모가 같아지므로 $1+1+1=3$ 이 되고, $2S\ge 3$ 이다.

## 조화평균 증명

세 분수에 $1$ 씩 더하면 분자가 모두 $a+b+c$ 가 된다. $x=b+c$, $y=c+a$, $z=a+b$ 로 두면 $a+b+c=\frac{x+y+z}2$ 이므로 다음과 같다.

$$
S+3=\frac{x+y+z}{2}\Bigl(\frac1x+\frac1y+\frac1z\Bigr)
$$

[산술-기하 평균 부등식](am-gm-inequality.md)이 주는 산술평균과 조화평균의 순서 $(x+y+z)\bigl(\frac1x+\frac1y+\frac1z\bigr)\ge 9$ 로 $S+3\ge\frac92$, 곧 $S\ge\frac32$ 다[^1].

## Shapiro 부등식

Nesbitt 부등식은 $n$ 개의 양수 $x\_1,\dots,x\_n$ 을 둥글게 놓고 $\frac{x\_i}{x\_{i+1}+x\_{i+2}}$ 를 더한 합이 $\frac n2$ 이상인지 묻는 Shapiro 부등식(Shapiro inequality)의 $n=3$ 인 경우다[^1].

# 활용

- 분수 부등식의 표준 예. 분자와 분모가 엇갈린 꼴을 Cauchy–Schwarz, 재배열, 평균 부등식으로 각각 다루는 방법을 한 문제에서 견준다.
- 삼각형의 부등식. 삼각형의 변 $a,b,c$ 에 대해 $b+c$ 는 둘레에서 $a$ 를 뺀 값이므로, 변과 나머지 두 변의 합의 비를 더한 값이 $3/2$ 이상이고 정삼각형에서 등호가 성립한다.

[^1]: Wikipedia, "Nesbitt's inequality", https://en.wikipedia.org/wiki/Nesbitt%27s_inequality

# 연관 문서

## 선수지식

- [재배열 부등식](rearrangement-inequality.md)
- [Cauchy–Schwarz 부등식](cauchy-schwarz.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #algebra

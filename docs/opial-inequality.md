# Opial 부등식

# 개요

**Opial 부등식(Opial's inequality)** 은 구간 $\lbrack 0,h\rbrack$ 의 양 끝에서 $0$ 인 함수 $x$ 에 대해, 함수와 도함수를 곱한 $\lvert x x'\rvert$ 의 적분이 도함수 제곱의 적분의 $h/4$ 배를 넘지 않는다는 부등식이다[^1]. 양 끝을 고정한 줄이 많이 휘면 줄의 높이와 기울기가 함께 커지는데, 두 양의 곱이 얼마나 커질 수 있는지를 기울기의 에너지 하나로 막는다. 미분방정식의 해가 두 점에서 $0$ 이 되려면 구간이 얼마나 길어야 하는지 따질 때, 해와 그 도함수의 곱이 나오는 적분을 이 부등식으로 누른다.

# 직관

$h=2$ 로 두고 꼭대기가 $t=1$ 인 천막 꼴 함수를 본다.

$$
x(t)=\begin{cases}t & 0\le t\le 1\cr 2-t & 1\le t\le 2\end{cases}
$$

$\lvert x'\rvert=1$ 이므로 $\int_0^2(x')^2=2$ 이고, $\lvert xx'\rvert=x$ 라 $\int_0^2\lvert xx'\rvert$ 는 천막의 넓이 $1$ 이다. 오른쪽은 $\frac24\cdot 2=1$ 이어서 두 쪽이 같다.

$x(t)=\sin(\pi t/2)$ 로 바꾸면 $x'=\frac\pi2\cos(\pi t/2)$ 이고, $u=\pi t/2$ 로 치환해 왼쪽을 계산하면 $\int_0^\pi\lvert\sin u\cos u\rvert\thinspace du=1$ 이다. 오른쪽은 $\frac24\cdot\frac{\pi^2}4=\frac{\pi^2}8\approx 1.23$ 이라 부등식이 여유 있게 성립한다. [Wirtinger 부등식](wirtinger-inequality.md)의 Dirichlet 판본에서는 사인 곡선이 가장 나쁜 함수였는데, 여기서는 기울기를 한 크기로 고르게 쓰는 천막 꼴이 가장 나쁘다.

# 정의

$h\gt 0$ 이고 $x:\lbrack 0,h\rbrack\to\mathbb R$ 가 절대연속이며 $x'$ 의 제곱이 적분가능하다고 하자. 경계조건은 $x(0)=x(h)=0$ 이다. 직관 절의 천막 꼴 함수는 $t=1$ 에서 꺾이지만 절대연속이므로 이 조건에 든다.

# 성질

## 부등식

정의 절의 조건에서 다음이 성립하고, 상수 $h/4$ 는 가장 작은 상수다[^1].

$$
\int_0^h\lvert x(t)x'(t)\rvert\thinspace dt\le\frac h4\int_0^h x'(t)^2\thinspace dt
$$

직관 절의 천막 꼴 함수를 길이 $h$ 로 늘인 함수에서 등호가 성립하므로 상수를 줄일 수 없다.

## 반으로 나눈 증명

구간을 $\lbrack 0,h/2\rbrack$ 와 $\lbrack h/2,h\rbrack$ 로 나눈다. 왼쪽 절반에서 다음 함수를 둔다.

$$
z(t)=\int_0^t\lvert x'(s)\rvert\thinspace ds
$$

$x(0)=0$ 이므로 $\lvert x(t)\rvert\le z(t)$ 이고, $z'=\lvert x'\rvert$ 다. 그래서 왼쪽 절반의 적분은 $z$ 하나로 누를 수 있다.

$$
\int_0^{h/2}\lvert xx'\rvert\le\int_0^{h/2}zz'=\frac12z(h/2)^2
$$

[Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 $z(h/2)^2\le\frac h2\int_0^{h/2}(x')^2$ 이므로, 왼쪽 절반의 적분은 $\frac h4\int_0^{h/2}(x')^2$ 이하다. 오른쪽 절반에서는 $x(h)=0$ 을 써서 $z$ 를 $t$ 에서 $h$ 까지의 적분으로 두면 같은 계산이 된다. 두 절반을 더하면 부등식이다.

등호가 되려면 Cauchy–Schwarz 에서 $\lvert x'\rvert$ 가 각 절반에서 상수여야 하고, $\lvert x\rvert=z$ 이려면 $x$ 가 왼쪽 절반에서 단조여야 한다. 천막 꼴 함수가 이 두 조건을 모두 만족한다.

## 한쪽 끝만 고정한 판본

$x(0)=0$ 만 주어지면 증명의 왼쪽 절반 계산을 구간 $\lbrack 0,h\rbrack$ 전체에 그대로 쓸 수 있다. $z(h)^2\le h\int_0^h(x')^2$ 이므로 상수가 $h/2$ 가 된다.

$$
\int_0^h\lvert x(t)x'(t)\rvert\thinspace dt\le\frac h2\int_0^h x'(t)^2\thinspace dt
$$

$x(t)=t$ 에서 양변이 모두 $h^2/2$ 라 등호다. 양 끝을 고정하면 함수가 가운데에서 되돌아와야 하므로 상수가 절반으로 준다.

# 활용

- 두 점에서 $0$ 이 되는 해의 간격. $x''+q(t)x=0$ 의 해가 $0$ 과 $h$ 에서 $0$ 이고 $0$ 이 아닌 함수라 하자. 양변에 $x$ 를 곱해 부분적분하면 $\int_0^h(x')^2=\int_0^h qx^2$ 이다. $Q(t)=\int_0^tq$ 로 두고 오른쪽을 한 번 더 부분적분하면 경계 항이 사라져 $\int_0^h qx^2=-2\int_0^h Qxx'$ 이 된다. $\lvert Q\rvert$ 의 최댓값을 $K$ 라 하고 Opial 부등식을 쓰면 $\int(x')^2\le 2K\cdot\frac h4\int(x')^2$ 이므로 $hK\ge 2$ 다. 해가 두 점에서 $0$ 이 되려면 그 사이 구간이 $2/K$ 이상이어야 한다는 뜻이다.
- 일반화. 거듭제곱 $\lvert x\rvert^p\lvert x'\rvert^q$ 꼴, 가중치를 붙인 꼴, 고계 도함수 꼴로 넓힌 부등식들이 이어졌고, 이들을 한데 묶는 판본이 있다[^1].

[^1]: C. A. J. Klaassen, "Sharp unifying generalizations of Opial's inequality", arXiv:2312.05150.

# 연관 문서

## 선수지식

- [Wirtinger 부등식](wirtinger-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #functional_analysis #theorem

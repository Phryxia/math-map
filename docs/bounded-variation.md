# 유계변동 함수

# 개요

**유계변동 함수(function of bounded variation)** 는 구간 위에서 위아래로 움직인 거리를 모두 더한 값이 유한한 함수다. $\lbrack 0,1\rbrack$ 위의 $x\sin(1/x)$ 는 원점 근처에서 끝없이 오르내리고, 오르내린 거리를 더하면 무한대가 된다. 함수의 움직임을 분할마다 더해 그 상한으로 재면 이런 함수가 걸러진다. 남은 유계변동 함수는 증가함수 두 개의 차로 적을 수 있어 단조함수의 성질로 다룬다.

# 직관

$\lbrack a,b\rbrack$ 를 잘게 나누고 이웃한 두 점의 함숫값 차를 절댓값으로 더한다. 분할을 더 잘게 하면 이 합은 줄지 않으므로 상한이 총 움직임이다. 단조함수에서는 어떤 분할에서도 합이 $\lvert f(b)-f(a)\rvert$ 로 같다.

$f(x)=x\sin(1/x)$, $f(0)=0$ 은 원점에서 [연속](continuity.md)이다. $x_k=1/((k+1/2)\pi)$ 에서 $f(x_k)=(-1)^kx_k$ 이므로 이웃한 두 점의 차는 $x_k+x_{k+1}$ 이고, 이 값은 $1/((k+1)\pi)$ 보다 크다. 이 값을 $k$ 에 대해 더하면 [조화급수](harmonic-series.md)처럼 발산하므로 총 움직임이 무한하다.

# 정의

## 변동

분할 $P:a=x_0\lt x_1\lt \dots\lt x_n=b$ 에 대한 변동의 상한인 다음 값이 $f$ 의 **총변동(total variation)** 이다.

$$
V_a^b(f)=\sup_P\sum\lvert f(x_i)-f(x_{i-1})\rvert
$$

합은 $i=1$ 부터 $n$ 까지 걸치고, 상한은 모든 분할 $P$ 에 걸친다. $V_a^b(f)\lt \infty$ 이면 $f$ 가 $\lbrack a,b\rbrack$ 에서 유계변동이라 하고 $f\in BV\lbrack a,b\rbrack$ 로 쓴다(bounded variation). $f(x)=x^2$ 는 $\lbrack -1,0\rbrack$ 에서 감소하고 $\lbrack 0,1\rbrack$ 에서 증가하므로 $V_{-1}^1(f)=1+1=2$ 다. 직관 절의 $x\sin(1/x)$ 는 $\lbrack 0,1\rbrack$ 에서 유계변동이 아니다.

## 절대연속

$f$ 가 **절대연속(absolutely continuous)** 이라 함은 임의의 $\varepsilon\gt 0$ 에 대해 $\delta\gt 0$ 이 있어, 서로 겹치지 않는 구간들 $(a_i,b_i)$ 의 길이 합이 $\delta$ 보다 작을 때마다 다음 부등식이 성립하는 것이다.

$$
\sum\lvert f(b_i)-f(a_i)\rvert\lt \varepsilon
$$

합은 모든 구간 $(a_i,b_i)$ 에 걸친다. 구간을 하나만 쓰면 [균등연속](uniform-continuity.md)의 정의이고, 유한 개를 한꺼번에 재는 점이 다르다. $\lvert f(x)-f(y)\rvert\le L\lvert x-y\rvert$ 인 함수는 $\delta=\varepsilon/L$ 로 잡으면 절대연속이다.

# 성질

## Jordan 분해

Jordan 분해(Jordan decomposition)는 유계변동 함수를 증가함수의 차로 적는 동치다. $f\in BV\lbrack a,b\rbrack$ 일 필요충분조건은 $f=g-h$ 인 증가함수 $g,h$ 가 존재하는 것이다.

증명은 $g(x)=V_a^x(f)$ 로 두는 데서 시작한다. 그러면 $g$ 가 증가한다. $x\lt y$ 에서 $f(y)-f(x)\le V_x^y(f)=g(y)-g(x)$ 이므로 $h=g-f$ 도 증가한다. 역방향은 증가함수가 유계변동이고 유계변동이 차에 대해 닫혀 있다는 사실이다.

## 거의 어디서나 미분가능

증가함수는 Lebesgue 측도로 거의 모든 점에서 [미분](derivative.md)가능하다([Lebesgue 미분정리](lebesgue-differentiation.md)). Jordan 분해로 유계변동 함수도 거의 어디서나 미분가능하고 $f'$ 이 [Lebesgue 적분](lebesgue-integral.md)에 대해 가적분이다.

증가함수에 대해 다음 부등식이 성립하고, 등호가 성립하지 않는 함수가 있다.

$$
\int_a^b f'(x)\thinspace dx\le f(b)-f(a)
$$

## 포함관계

Lipschitz 함수의 부류를 $\mathrm{Lip}$, 절대연속 함수의 부류를 $\mathrm{AC}$, 연속함수의 부류를 $C^0$ 이라 하면 다음 포함관계가 있다.

$$
\mathrm{Lip}\subset\mathrm{AC}\subset BV\cap C^0\subset BV
$$

절대연속 함수는 유계변동이고 연속이다. [Cantor 함수](cantor-set.md)는 연속이고 증가하므로 유계변동이다. 도함수가 거의 어디서나 $0$ 인데 함숫값은 $0$ 에서 $1$ 까지 오르므로 절대연속은 아니다.

## 미적분의 기본정리

$f$ 가 $\lbrack a,b\rbrack$ 에서 절대연속일 필요충분조건은 $f'$ 이 거의 어디서나 존재하고 가적분이며 다음 등식이 성립하는 것이다.

$$
f(x)=f(a)+\int_a^x f'(t)\thinspace dt
$$

[Riemann 적분](riemann-integral.md)판에서 요구하던 도함수의 연속성이 절대연속으로 바뀐다. 가적분 함수 $g$ 의 부정적분은 언제나 절대연속이므로, 이 정리가 절대연속 함수와 $L^1$ 함수를 미분과 적분으로 잇는다.

## Lebesgue 분해

유계변동이고 연속인 함수는 절대연속 부분과 특이 부분의 합으로 갈라진다. 특이 부분은 도함수가 거의 어디서나 $0$ 인 부분이고 Cantor 함수가 그 예다. 같은 분해가 [측도](measure.md) 쪽에서 [Radon–Nikodym 정리](radon-nikodym.md)의 절대연속 성분과 특이 성분의 분해다.

## 측도의 절대연속과 대응

절대연속이라는 말은 함수에 대해서도 측도에 대해서도 쓴다. 증가하는 오른쪽 연속 함수에서 두 뜻이 같은 조건이 된다.

$F$ 가 $\lbrack a,b\rbrack$ 에서 증가하고 오른쪽 연속이라 하고, $\mu_F$ 를 $\mu_F((c,d\rbrack)=F(d)-F(c)$ 로 정한 [Lebesgue–Stieltjes 측도](caratheodory-extension.md)라 한다. $F$ 가 절대연속 함수인 것과 $\mu_F\ll\lambda$ 인 것이 동치이고, 그때 Radon–Nikodym 도함수가 $F'$ 과 거의 어디서나 같다.

증명은 $\mu_F\ll\lambda$ 를 $\varepsilon$ 과 $\delta$ 로 쓰는 데서 시작한다. 그러면 $\lambda(E)\lt\delta$ 일 때 $\mu_F(E)\lt\varepsilon$ 이라는 조건이 된다. $E$ 를 겹치지 않는 구간 $(a_i,b_i\rbrack$ 의 합집합으로 잡으면 $\lambda(E)$ 는 $b_i-a_i$ 의 합이고 $\mu_F(E)$ 는 $F(b_i)-F(a_i)$ 의 합이므로 위의 절대연속 정의와 같은 식이다. 구간의 유한 합집합이 Borel 집합을 생성하므로 두 조건이 동치다. 도함수의 일치는 미적분의 기본정리 절의 표현 $F(x)=F(a)+\int_a^x F'$ 을 $\mu_F$ 의 적분으로 쓴 것이다.

Cantor 함수에서는 $\mu_F$ 가 Cantor 집합에 실려 있고 그 집합의 Lebesgue 측도가 $0$ 이므로 $\mu_F\ll\lambda$ 가 성립하지 않는다. 함수 쪽에서 절대연속이 아닌 것과 측도 쪽에서 특이인 것이 같은 사실이다.

# 활용

## Riemann–Stieltjes 적분

적분자 $g$ 가 유계변동이면 연속함수 $f$ 에 대해 [Riemann–Stieltjes 적분](riemann-stieltjes-integral.md) $\int_a^b f\thinspace dg$ 가 존재한다. 유계변동은 이 적분이 정의되는 적분자의 부류이고, 대응하는 [부호 측도](signed-measures.md)의 전변동이 $V_a^b(g)$ 다. $C\lbrack a,b\rbrack$ 의 쌍대공간은 유계변동 함수로 기술하고([Riesz–Markov–Kakutani 표현 정리](riesz-markov-kakutani.md)의 구간 판본), 연속 범함수는 $f\mapsto\int_a^b f\thinspace dg$ 꼴이다.

## 곡선의 길이

평면 곡선 $t\mapsto(x(t),y(t))$ 의 길이가 유한할 필요충분조건은 두 좌표함수가 유계변동인 것이다. 길이는 좌표별 총변동이 아니라 분할 위 선분 길이 합의 상한이다. 두 좌표가 절대연속이면 길이는 다음 적분이다.

$$
\int\sqrt{x'(t)^2+y'(t)^2}\thinspace dt
$$

적분 구간은 매개변수 $t$ 의 정의역 전체다.

## 확률 분포함수

분포함수는 증가하고 유계이므로 유계변동이다. 분포가 절대연속이라는 것은 분포함수가 절대연속 함수라는 것과 같고, 그때 도함수가 [확률밀도](probability-density.md)다. 이산 성분과 특이 성분의 분리가 위의 Lebesgue 분해다.

# 연관 문서

## 선수지식

- [미분](derivative.md)
- [Lebesgue 적분](lebesgue-integral.md)

## 더 알아보기

### 적분

- [Riemann–Stieltjes 적분](riemann-stieltjes-integral.md)
- [Denjoy 적분](denjoy-integral.md)

### 미분

- [Lebesgue 미분정리](lebesgue-differentiation.md)
- [Luzin N 성질](luzin-n-property.md)
- [Rademacher 정리](rademacher-theorem.md)

### 다른 분야

- [Mumford–Shah 범함수](mumford-shah-functional.md)
- [Koksma–Hlawka 부등식](koksma-hlawka-inequality.md)

#measure_theory #analysis #probability

# 저강압성

# 개요

**저강압성(hypocoercivity)** 은 감쇠가 일부 변수에만 직접 걸리는 계가, 감쇠를 받지 않는 변수를 감쇠를 받는 변수로 옮기는 움직임 덕분에 결국 모든 방향에서 지수적으로 평형에 다가가는 성질이다. 용수철에 매단 추에 공기 저항만 걸리면 저항은 속도에만 작용하지만, 추가 움직이는 동안 위치의 어긋남이 속도로 바뀌므로 위치도 $0$ 으로 간다.

저강압성은 에너지에 위치와 속도의 곱을 조금 더한 수정된 에너지를 만들고, 그 수정된 에너지가 지수적으로 줄어드는 것을 보여 평형으로의 수렴 속도를 계산한다.

# 직관

마찰 계수 $\gamma\gt 0$ 인 진동자를 본다. $x$ 는 위치, $p$ 는 속도다.

$$
\dot x=p,\qquad\dot p=-x-\gamma p
$$

에너지 $E$ 를 $x^2$ 과 $p^2$ 의 합의 절반으로 둔다.

$$
E=\frac12(x^2+p^2)
$$

$E$ 를 시간으로 미분하고 운동방정식을 넣으면 다음과 같다.

$$
\begin{aligned}
\frac{dE}{dt}&=x\dot x+p\dot p\cr
&=xp+p(-x-\gamma p)\cr
&=-\gamma p^2
\end{aligned}
$$

$E$ 는 줄어들지만, $p=0$ 인 순간에는 줄어드는 양이 $0$ 이다. 그래서 $dE/dt\le -cE$ 꼴의 부등식은 어떤 $c\gt 0$ 으로도 성립하지 않고, 이 식만으로는 지수적 감소를 얻지 못한다.

$p=0$ 이고 $x\ne 0$ 인 순간에도 $\dot p=-x\ne 0$ 이므로 곧 $p$ 가 생긴다. 이 움직임을 잡으려고 $xp$ 의 변화를 계산한다.

$$
\begin{aligned}
\frac{d}{dt}(xp)&=\dot xp+x\dot p\cr
&=p^2+x(-x-\gamma p)\cr
&=p^2-x^2-\gamma xp
\end{aligned}
$$

$x^2$ 앞에 음수가 나온다. 작은 $\varepsilon\gt 0$ 으로 수정된 에너지 $F=E+\varepsilon xp$ 를 두고 두 결과를 더한다.

$$
\begin{aligned}
\frac{dF}{dt}&=-\gamma p^2+\varepsilon(p^2-x^2-\gamma xp)\cr
&=-(\gamma-\varepsilon)p^2-\varepsilon x^2-\varepsilon\gamma xp
\end{aligned}
$$

이제 $x^2$ 과 $p^2$ 이 모두 음의 계수를 갖는다. 남은 교차항은 $\vert xp\vert$ 를 $x^2$ 과 $\gamma^2p^2$ 의 평균 이하로 누르는 부등식으로 처리한다.

$$
\varepsilon\gamma\vert xp\vert\le\frac{\varepsilon}2x^2+\frac{\varepsilon\gamma^2}2p^2
$$

그러면 우변은 다음 이하다.

$$
-\Bigl(\gamma-\varepsilon-\frac{\varepsilon\gamma^2}2\Bigr)p^2-\frac{\varepsilon}2x^2
$$

$\varepsilon$ 이 $\gamma$ 와 $1/\gamma$ 에 비해 작으면 $p^2$ 의 계수도 양수로 남아서, 우변이 어떤 $c\gt 0$ 으로 $-c(x^2+p^2)$ 이하가 된다. 또 $\vert xp\vert\le E$ 이므로 $F$ 는 $(1-\varepsilon)E$ 와 $(1+\varepsilon)E$ 사이에 있다. 그래서 $F$ 가 지수적으로 줄고, $E$ 도 지수적으로 준다. 잡음을 더한 관성 [Langevin 동역학](langevin-dynamics.md)의 분포가 평형으로 가는 문제에서도 같은 일을 함수 공간에서 한다.

# 정의

## 관성 Langevin 생성작용소

$\mathbb R^d\times\mathbb R^d$ 의 관성 Langevin 방정식은 다음과 같다. $V$ 는 위치의 퍼텐셜이고, $B$ 는 $d$ 차원 Brown 운동이다.

$$
\begin{aligned}
dX&=P\thinspace dt\cr
dP&=-\nabla V(X)\thinspace dt-\gamma P\thinspace dt+\sqrt{2\gamma}\thinspace dB
\end{aligned}
$$

이 방정식의 생성작용소는 다음이다.

$$
L=p\cdot\nabla_x-\nabla V(x)\cdot\nabla_p+\gamma(\Delta_p-p\cdot\nabla_p)
$$

평형 측도 $\mu$ 는 위치에서 $e^{-V(x)}$, 속도에서 표준 Gauss 밀도를 곱한 것에 비례한다.

$$
\mu(dx\thinspace dp)\propto e^{-V(x)-\vert p\vert^2/2}\thinspace dx\thinspace dp
$$

첫 두 항을 $B$ 로 쓰면 $B$ 는 $L^2(\mu)$ 에서 반대칭이다. 셋째 항은 $-\gamma\nabla_p^\ast\nabla_p$ 이고, 여기서 $\nabla_p^\ast$ 는 $L^2(\mu)$ 에서의 수반이다. $B$ 의 몫은 내적에서 $0$ 이 되므로 다음이 성립한다.

$$
-\langle Lf,f\rangle_{L^2(\mu)}=\gamma\int\vert\nabla_pf\vert^2\thinspace d\mu
$$

$f$ 가 $x$ 에만 의존하면 우변이 $0$ 이다. 직관 절의 $p=0$ 인 순간과 같다.

## 강압과 저강압

[Hilbert 공간](hilbert-spaces.md) $\mathcal H$ 위의 작용소 $L=-A^\ast A+B$ 를 본다. $B$ 는 반대칭이고, $\Pi$ 는 $L$ 의 핵으로의 직교사영이다. 어떤 $\lambda\gt 0$ 에 대해 다음이 성립하면 $L$ 이 **강압(coercive)** 이라 한다.

$$
\langle -Lh,h\rangle\ge\lambda\Vert h-\Pi h\Vert^2
$$

$L$ 이 강압이면 평형에서 떨어진 정도가 처음부터 비율 $\lambda$ 로 줄어든다.

$$
\Vert e^{tL}h-\Pi h\Vert\le e^{-\lambda t}\Vert h-\Pi h\Vert
$$

상수 $C\ge 1$ 과 $\lambda\gt 0$ 이 있어서 다음이 성립하면 $L$ 이 $\mathcal H$ 에서 **저강압(hypocoercive)** 이라 한다.

$$
\Vert e^{tL}h-\Pi h\Vert\le Ce^{-\lambda t}\Vert h-\Pi h\Vert
$$

직관 절의 진동자에서는 $C=1$ 로 쓸 수 없고 $C\gt 1$ 인 상수로 쓸 수 있다. $p=0$ 인 순간에는 $E$ 가 줄지 않아서, 처음 잠깐은 $e^{-\lambda t}$ 보다 느리게 줄기 때문이다. 관성 Langevin 생성작용소도 같은 이유로 $L^2(\mu)$ 에서 강압이 아니다.

# 성질

## 교환자 조건

관성 Langevin 의 경우 $A=\sqrt\gamma\thinspace\nabla_p$ 이고 교환자는 $\lbrack A,B\rbrack=\sqrt\gamma\thinspace\nabla_x$ 다. $A$ 가 직접 줄이지 못하는 $x$ 방향의 기울기가 교환자에서 나온다. [Hörmander 정리](hormander-theorem.md)가 해의 매끄러움을 얻는 데 쓰는 것과 같은 교환자다.

정리(Villani)[^1]. $V$ 가 매끄럽고, $e^{-V}dx$ 가 [Poincaré 부등식](poincare-inequality.md)을 만족하고, 어떤 상수 $C$ 로 $\vert\nabla^2V\vert\le C(1+\vert\nabla V\vert)$ 이면, 관성 Langevin 생성작용소는 $H^1(\mu)$ 에서 저강압이다.

증명은 직관 절의 $F$ 를 함수 공간으로 옮긴다. 다음 노름을 쓴다.

$$
\begin{aligned}
&\Vert h\Vert^2+a\Vert Ah\Vert^2\cr
&+2b\langle Ah,\lbrack A,B\rbrack h\rangle\cr
&+c\Vert\lbrack A,B\rbrack h\Vert^2
\end{aligned}
$$

여기서 $a,b,c$ 는 $b^2\lt ac$ 인 작은 양수다. $b^2\lt ac$ 는 교차항이 커서 이 식이 음수가 되는 일을 막고, 식이 보통의 $H^1$ 노름과 상수배 안에서 같게 한다. 교차항 $\langle Ah,\lbrack A,B\rbrack h\rangle$ 이 직관 절의 $xp$ 이고, 시간에 대해 미분하면 $\Vert\nabla_xh\Vert^2$ 앞에 음수가 나온다. Poincaré 부등식으로 $\Vert\nabla_xh\Vert^2+\Vert\nabla_ph\Vert^2$ 가 $\Vert h-\Pi h\Vert^2$ 를 누른다.

## L² 판본

정리(Dolbeault–Mouhot–Schmeiser)[^2]. 같은 종류의 가정에서 $L^2(\mu)$ 노름에 작은 교차항을 더한 노름으로 $L^2(\mu)$ 에서 직접 저강압을 얻는다. 교차항은 위치만의 성분에 작용하는 유계 작용소로 만든다.

## 수렴 속도

직관 절의 진동자는 $(x,p)$ 에 다음 행렬을 곱하는 선형 방정식이다.

$$
\begin{pmatrix}0&1\cr -1&-\gamma\end{pmatrix}
$$

이 행렬의 고윳값 $\lambda$ 는 특성방정식의 근이다.

$$
\begin{aligned}
\lambda^2+\gamma\lambda+1&=0\cr
\lambda&=\frac{-\gamma\pm\sqrt{\gamma^2-4}}2
\end{aligned}
$$

감쇠율은 고윳값의 실수부 가운데 가장 큰 것의 부호를 바꾼 값이다. $\gamma\lt 2$ 이면 근호 안이 음수라서 실수부가 $-\gamma/2$ 이고, 감쇠율은 $\gamma/2$ 다. $\gamma\ge 2$ 이면 두 근이 실수이고, 덜 음수인 근에서 감쇠율 $(\gamma-\sqrt{\gamma^2-4})/2$ 가 나온다. 예를 들어 $\gamma=1$ 이면 $0.5$, $\gamma=2$ 이면 $1$, $\gamma=5$ 이면 약 $0.21$ 이다. 마찰이 너무 작으면 감쇠가 느리고, 너무 크면 위치가 속도를 따라가지 못해 느리다. $\gamma=2$ 에서 가장 빠르다.

# 활용

- 표본추출. 관성 Langevin 방정식을 이산화한 표본추출은 마찰을 적당히 고르면 과대감쇠 Langevin 보다 적은 걸음으로 평형에 가까워지고, 그 분석이 저강압 노름을 쓴다. [Hamiltonian Monte Carlo](hamiltonian-monte-carlo.md)도 같은 위치와 운동량 구조를 쓴다.
- 운동론 방정식. 공간적으로 비균질한 Boltzmann 방정식의 해가 전역 평형으로 다가가는 속도를 Desvillettes–Villani 가 같은 교차항 방법으로 얻었다[^3].
- [Fokker–Planck 방정식](fokker-planck.md)의 평형 수렴. 관성 Langevin 의 밀도가 따르는 운동론적 Fokker–Planck 방정식의 해가 Gibbs 밀도로 지수적으로 수렴한다.

[^1]: C. Villani, *Hypocoercivity*, Mem. Amer. Math. Soc. **202** (2009), no. 950.

[^2]: J. Dolbeault, C. Mouhot, C. Schmeiser, *Hypocoercivity for linear kinetic equations conserving mass*, Trans. Amer. Math. Soc. **367** (2015), 3807–3828.

[^3]: L. Desvillettes, C. Villani, *On the trend to global equilibrium for spatially inhomogeneous kinetic systems: the Boltzmann equation*, Invent. Math. **159** (2005), 245–316.

# 연관 문서

## 선수지식

- [Langevin 동역학](langevin-dynamics.md)
- [Poincaré 부등식](poincare-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #functional_analysis

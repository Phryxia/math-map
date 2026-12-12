# WKB 근사

# 개요

**WKB 근사(Wentzel–Kramers–Brillouin approximation)** 는 빠르게 진동하거나 감쇠하는 해를 갖는 미분방정식의 근사해를 구하는 방법이다. 예로 굵기가 위치에 따라 천천히 바뀌는 줄 위를 짧은 파동이 지나가면 파장이 위치마다 조금씩 달라져, 상수계수 방정식의 해 $e^{ikx}$ 를 그대로 쓸 수 없다. WKB 근사는 해를 [지수함수](exponential-function.md)의 지수에 놓인 함수로 적고 그 함수를 작은 매개변수의 거듭제곱으로 전개해 위치마다 바뀌는 파장을 계산한다.

# 직관

최고계 도함수 앞에 작은 매개변수가 붙은 미분방정식

$$
\epsilon^2 y''(x) = Q(x)\thinspace y(x)
$$

에는 [상미분방정식](ordinary-differential-equations.md)의 표준적인 해법이 통하지 않는다. $\epsilon\to0$ 에서 방정식의 계수(階數)가 떨어지므로, 해를 $y_0+\epsilon y_1+\cdots$ 로 놓는 정칙 섭동(regular perturbation)은 $Qy_0=0$ 에서 $y_0=0$ 이 되어 쓸 수 없다.

$Q$ 가 양의 상수 $k^2$ 이면 해는 $e^{\pm kx/\epsilon}$ 로 정확하다. 그래서 $Q$ 가 천천히 변할 때도 해를 $e^{S(x)/\epsilon}$ 꼴로 놓고 지수 $S$ 를 $\epsilon$ 의 거듭제곱으로 전개한다. 최저 차수에서 $S'=\pm\sqrt{Q}$ 이고, 위상이나 감쇠율이 자리마다 $\int\sqrt Q$ 로 쌓인다.

## 느리게 변하는 매질 속의 파동

$Q\lt 0$ 인 영역에서 해는 파수 $k(x)=\sqrt{-Q(x)}/\epsilon$ 로 진동한다. 매질이 파장에 비해 느리게 변하면 파동이 국소적으로 평면파처럼 행동하고 위상은 $\int k\thinspace dx$ 로 누적된다. 흐르는 에너지가 보존되어 $k\cdot(\text{진폭})^2$ 이 일정해야 하므로 진폭이 $k^{-1/2}$ 이고, 이것이 앞인자 $Q^{-1/4}$ 의 내용이다.

## Q 의 영점 근처

근사가 성립하려면 파장이 매질의 변화 규모보다 훨씬 작아야 한다. $Q(x_0)=0$ 인 점 $x_0$ 에서는 파장이 무한대로 커져 이 조건이 성립하지 않으므로 그 부근을 따로 푼다. $Q$ 를 $x_0$ 근처에서 선형으로 근사하면 방정식이 Airy 방정식이 되고, [Airy 함수](airy-functions.md)의 점근 거동을 양쪽 WKB 해와 겹치는 구간에서 맞추면 양쪽 해 사이의 관계가 나온다.

# 정의

## 지수부의 전개

해를 다음으로 놓고 대입한 뒤 $\epsilon$ 의 거듭제곱별로 맞춘다.

$$
y(x) \thickspace=\thickspace \exp\left(\frac{1}{\epsilon}\sum_{n \ge 0}\epsilon^{n} S_n(x)\right)
$$

위의 지수 전체를 $\Phi$ 로 쓰면 $y'=\Phi'y$ 이고 한 번 더 미분하면 $y''=(\Phi''+\Phi'^2)y$ 다. 이를 방정식에 넣고 $y$ 로 나누면 다음이 된다.

$$
\epsilon^2\Phi'^2+\epsilon^2\Phi''=Q
$$

$\Phi'^2$ 를 전개하면 $\epsilon^{-2}$ 의 계수가 $(S_0')^2$, $\epsilon^{-1}$ 의 계수가 $2S_0'S_1'$ 이다. $\Phi''$ 의 $\epsilon^{-1}$ 계수는 $S_0''$ 다. 그래서 $\epsilon^2$ 을 곱한 좌변에서 $\epsilon^0$ 항과 $\epsilon^1$ 항을 따로 모으면 최저 두 차수가 다음이다. 앞의 것을 **eikonal 방정식(eikonal equation)**, 뒤의 것을 **수송 방정식(transport equation)** 이라 한다.

$$
(S_0')^2 = Q, \qquad 2S_0'S_1' + S_0'' = 0
$$

첫 식에서 $S_0'=\pm\sqrt Q$ 이므로 $S_0=\pm\int^x\sqrt Q\thinspace dt$ 다. 둘째 식을 $S_1'$ 에 대해 풀면 다음이고, $S_0'^2=Q$ 이므로 $\log S_0'=\tfrac12\log Q$ 다.

$$
S_1'=-\frac{S_0''}{2S_0'}=-\frac12(\log S_0')'=-\frac14(\log Q)'
$$

그래서 $S_1=-\tfrac14\log Q$ 이고 $e^{S_1}=Q^{-1/4}$ 가 앞인자가 된다. 두 독립해가 다음이다.

$$
y_{\pm}(x) \thickspace\sim\thickspace \frac{1}{Q(x)^{1/4}}\exp\left(\pm\frac{1}{\epsilon}\int^{x}\sqrt{Q(t)}\thinspace dt\right)
$$

$Q\lt 0$ 인 영역에서는 지수가 순허수가 되어 $\lvert Q\rvert^{-1/4}\cos$ 와 $\lvert Q\rvert^{-1/4}\sin$ 꼴의 진동해가 된다. 직관 절의 상수 $Q=k^2$ 이면 $S_0=\pm kx$, $S_1=0$ 이고 WKB 해가 정확한 해다. $Q=x$ 이면 $\int_0^x\sqrt t\thinspace dt=\tfrac23x^{3/2}$ 이고 $Q^{-1/4}=x^{-1/4}$ 이므로 $x\gt 0$ 에서 $y_\pm\sim x^{-1/4}\exp(\pm\tfrac{2}{3\epsilon}x^{3/2})$ 다.

## 타당성 조건

전개가 점근적이려면 다음 차수가 앞 차수보다 작아야 한다. 지수 안에서 $\epsilon^{-1}S_0'$ 와 $S_1'$ 을 견주면, $S_0'=\sqrt Q$ 와 $S_1'=-Q'/(4Q)$ 이므로 둘의 비는 $\epsilon Q'/(4Q^{3/2})$ 규모다. 이 비가 작아야 하므로 조건은 다음이다.

$$
\epsilon\thinspace\frac{\lvert Q' \rvert}{\lvert Q \rvert^{3/2}} \thickspace\ll\thickspace 1
$$

물리 표기로는 파장이 그 자리에서 변하는 정도가 1 보다 훨씬 작다는 뜻이다. $Q\to0$ 인 회전점에서 좌변이 발산한다.

## 회전점과 연결 공식

$Q(x_0)=0$ 인 점 $x_0$ 를 **회전점(turning point)** 이라 하고, $Q'(x_0)\ne 0$ 이면 단순 회전점이라 한다. 회전점 양쪽의 WKB 해를 잇는 규칙을 **연결 공식(connection formula)** 이라 한다. 직관 절의 $Q=x$ 는 $x_0=0$ 이 단순 회전점이다.

$Q'(x_0)\gt 0$ 인 단순 회전점에서 $Q(x)\approx Q'(x_0)(x-x_0)$ 로 근사하면 방정식이 Airy 방정식이 된다. $\mathrm{Ai}$ 의 두 방향 점근을 양쪽 WKB 해에 맞추면 다음 규칙을 얻는다. $\phi(x)=\epsilon^{-1}\bigl\lvert\int_{x_0}^{x}\sqrt{\lvert Q\rvert}\thinspace dt\bigr\rvert$ 로 둔다.

| 감쇠 영역 Q > 0 | ↔ | 진동 영역 Q < 0 |
|---|---|---|
| $\dfrac{1}{2Q^{1/4}}e^{-\phi}$ | ↔ | $\dfrac{1}{\lvert Q\rvert^{1/4}}\cos\left(\phi - \dfrac{\pi}{4}\right)$ |
| $\dfrac{1}{Q^{1/4}}e^{+\phi}$ | ↔ | $\dfrac{-1}{\lvert Q\rvert^{1/4}}\sin\left(\phi - \dfrac{\pi}{4}\right)$ |

$\pi/4$ 의 위상 이동은 Airy 함수의 진동 쪽 점근에 들어 있는 상수가 옮겨 온 것이다.

첫 줄은 감쇠해에서 진동해로 읽어야 한다. 반대로 읽으면 지수적으로 작은 항이 큰 항에 묻혀 계수가 결정되지 않는다. 작은 항의 계수가 Stokes 선을 건널 때 바뀌므로 큰 항이 주항인 쪽에서는 추적할 수 없고, 이 비대칭이 [Stokes 현상](stokes-phenomenon.md)이다.

# 성질

## 연결 공식과 Stokes 상수

WKB 해 두 개는 Stokes 현상의 두 지수항 $e^{\pm\phi}$ 에 대응한다. 회전점은 두 안장점이 합류하는 자리이고, 연결 공식의 계수 $\tfrac12$ 과 위상 $\pi/4$ 가 이 배치의 Stokes 상수다. 각 영역의 WKB 급수는 발산하며 그 발산률이 반대쪽 지수항의 크기를 가리킨다. 한쪽 급수의 계수 안에 다른 쪽 해가 들어 있다는 [Resurgence 이론](resurgence.md)의 예다.

## Bohr–Sommerfeld 양자화

$Q(x)=\tfrac{2m}{\hbar^2}\bigl(V(x)-E\bigr)$ 로 두고 $\epsilon=\hbar$ 로 보면 정상상태 [Schrödinger 방정식](schrodinger-equation.md)이 된다. 두 회전점 $a\lt b$ 사이에 파동이 갇힌 경우 양쪽에서 연결 공식을 적용해 같은 해가 되도록 요구하면 다음을 얻는다.

$$
\frac{1}{\hbar}\int_{a}^{b}\sqrt{2m\bigl(E - V(x)\bigr)}\thickspace dx \thickspace=\thickspace \pi\left(n + \frac12\right), \qquad n = 0, 1, 2, \dots
$$

작용이 $\hbar$ 의 반정수배라는 것이 WKB 의 보정이고, $1/2$ 은 회전점 두 개에서 각각 받은 $\pi/4$ 다. 조화진동자에서는 WKB 급수가 최저 차수 이후 모두 0 이므로 이 조건이 정확한 [고윳값](eigenvalues.md) $E_n=\hbar\omega(n+\tfrac12)$ 을 준다.

## Maslov 지표

양자화 조건을 닫힌 궤도 전체의 적분으로 쓰면 다음이 되고, 정수 $\mu$ 를 **Maslov 지표(Maslov index)** 라 한다.

$$
\oint p\thinspace dq \thickspace=\thickspace 2\pi\hbar\left(n+\frac{\mu}{4}\right)
$$

$\mu$ 는 퍼텐셜의 세부가 아니라 궤도가 어떤 종류의 되돌아옴을 몇 번 겪는지로 정해진다.

| 되돌아오는 자리 | 위상 이동 | μ 기여 |
|---|---|---|
| 단순 회전점, 곧 $V=E$ 인 부드러운 반사 | $\pi/4$ | 1 |
| 무한 장벽, 곧 $\psi=0$ 인 딱딱한 벽 | $\pi/2$ | 2 |

각 항목이 $\pi/4$ 단위이므로 $\mu/4$ 라는 형태가 나오고, 표를 적용하면 여러 양자화 조건이 한 식에서 갈라진다.

| 계 | 되돌아오는 자리 | μ | 양자화 조건 |
|---|---|---|---|
| 조화진동자 | 회전점 2 | 2 | $n+\tfrac12$ |
| 삼각 우물 $V=\lvert x\rvert$ | 회전점 2 | 2 | $n+\tfrac12$ |
| 무한 우물 | 벽 2 | 4 | $n+1$ |
| 반직선 $V=x$ 에 $x=0$ 벽 | 벽 1 + 회전점 1 | 3 | $n+\tfrac34$ |

무한 우물에서 $\oint p\thinspace dq=2pL=2\pi\hbar(n+1)$ 은 $E=(n+1)^2\pi^2\hbar^2/2mL^2$ 로 정확한 고윳값이다. 반직선 삼각 우물에서 $m=\hbar=1$ 로 두면

$$
\int_0^{E}\sqrt{2(E-x)}\thinspace dx=\frac{2\sqrt2}{3}E^{3/2}=\pi\Big(n+\frac34\Big)
$$

이다. 적분은 $u=E-x$ 로 바꾸면 $\sqrt2\int_0^Eu^{1/2}du$ 이고 $u^{1/2}$ 의 적분이 $\tfrac23E^{3/2}$ 이므로 가운데 값이 나온다. 이를 $E$ 에 대해 풀면

$$
E=\left(\frac{3\pi}{2\sqrt2}\Big(n+\frac34\Big)\right)^{2/3}
$$

이고 $n=0$ 에서 $E_0=1.8416$ 이다. 정확값은 Airy 함수의 첫 영점 $a_1$ 로 $-a_1/2^{1/3}=1.8558$ 이다. 같은 문제를 $V=\lvert x\rvert$ 의 홀함수 상태로 보면 $\mu=2$ 조건의 $n=1$ 이 되어 같은 값이 나온다.

$\mu$ 는 [정상위상법](stationary-phase.md)에서 임계점의 기여에 붙던 위상 $e^{i\pi\sigma(H)/4}$ 의 부호수다. 반고전 극한에서 파동함수는 고전 궤도들의 합이고 각 궤도의 기여에 작용 $S/\hbar$ 와 함께 이 위상이 붙는다.

$$
\psi\sim\sum_{\text{궤도}}A_j\thinspace\exp\Big(\frac i\hbar S_j-\frac{i\pi}{2}\mu_j\Big)
$$

기하적으로 $\mu_j$ 는 궤도가 위치공간으로 사영될 때 접히는 횟수, 곧 초곡선(caustic)을 지나는 횟수다. 접힐 때마다 $A_j$ 의 분모가 0 이 되어 WKB 진폭이 발산하고, 그 자리를 Airy 함수로 이어 붙이면 $\pi/2$ 의 위상 손실이 남는다. 주기 궤도의 합으로 상태밀도를 쓰는 Gutzwiller 대각합 공식에서도 각 궤도에 이 지표가 붙는다.

## 장벽 투과

$V\gt E$ 인 영역을 통과하는 확률은 감쇠해의 감쇠량으로 결정된다.

$$
T \thickspace\approx\thickspace \exp\left(-\frac{2}{\hbar}\int_{a}^{b}\sqrt{2m\bigl(V(x) - E\bigr)}\thickspace dx\right)
$$

지수 안의 값이 $\hbar$ 로 나누어지므로 투과율은 고전적 극한에서 지수적으로 0 이 된다. $\alpha$ 붕괴 수명의 에너지 민감성, 주사 터널링 현미경의 높이 분해능이 이 지수에서 나온다.

# 활용

## 고윳값 점근의 계산

양자화 조건은 퍼텐셜 하나만 적분하면 되므로 미분방정식을 수치로 풀지 않고 고윳값의 점근을 얻는다.

$V=\lvert x\rvert$ 의 정확한 준위는 Airy 함수의 영점으로 주어진다. $n=0$ 에서 정확값 $0.8086$ 에 대해 WKB 가 $0.8853$ 으로 9% 넘게 어긋나고, $n=5$ 에서는 정확값 $4.3817$ 에 대해 $4.3790$ 으로 0.1% 이내다. 낮은 준위에서 오차가 크고 큰 $n$ 에서 좋아진다.

## 파동 문제

빛이 굴절률이 서서히 변하는 매질을 지날 때의 기하광학 극한, 지진파의 주시 곡선, 플라스마 안의 전파 차단층이 같은 형태다. 회전점은 파동이 되돌아오는 지점이고 연결 공식이 그 반사에서 생기는 위상을 준다.

## 점근해석의 도구

WKB 는 특이 섭동의 가장 단순한 비자명 예다. 지수부의 전개, 영역별 근사와 정합 전개, 국소적으로 정확히 풀리는 모형 방정식(Airy), 연결 공식으로서의 Stokes 현상이 한 문제 안에 모두 나타난다.[^1]

[^1]: Carl M. Bender, Steven A. Orszag, *Advanced Mathematical Methods for Scientists and Engineers I*, Chapter 10 (WKB Theory), §§10.1–10.4. 지수 전개, 타당성 조건, 회전점과 연결 공식, 양자화 조건의 유도.

# 연관 문서

## 선수지식

- [상미분방정식](ordinary-differential-equations.md)
- [Airy 함수](airy-functions.md)

## 더 알아보기

- [정확한 WKB](exact-wkb.md)

#analysis #computation

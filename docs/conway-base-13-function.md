# Conway 13진 함수

# 개요

**Conway 13진 함수(Conway base 13 function)** 는 수를 13진법으로 적은 숫자열의 끝부분을 부호와 소수점이 있는 십진수로 읽어 값을 주는 함수다. 구간 위의 연속함수는 두 값 사이의 모든 값을 가진다는 것이 [중간값 정리](intermediate-value-theorem.md)다. 거꾸로 두 값 사이의 모든 값을 갖는 함수가 얼마나 불연속일 수 있는가가 물음이다.

Conway 13진 함수는 아무리 짧은 구간에서도 모든 실수를 값으로 가진다. 그래서 중간값 성질을 갖지만 어느 점에서도 연속이 아니다.

# 직관

$x\ne 0$ 에서 $\sin(1/x)$, $x=0$ 에서 $0$ 인 함수는 $0$ 근처에서 $-1$ 과 $1$ 사이를 끝없이 오가므로 중간값 성질을 갖지만 $0$ 에서 불연속이다. 이 함수가 흔들리는 자리는 $0$ 한 점뿐이다. 모든 점에서 불연속이려면 어느 구간에서든 함수가 크게 흔들려야 한다.

소수 전개에서 앞자리는 수가 놓인 위치를 정하고 뒷자리는 위치를 거의 바꾸지 않는다. $0.7$ 로 시작하는 수는 모두 $\lbrack 0.7,0.8\rbrack$ 에 있고, 그 뒤에 무엇을 적어도 이 구간을 벗어나지 않는다. 그러니 함숫값을 뒷자리만 보고 정하면, 앞자리로 정한 어느 짧은 구간에서도 뒷자리를 바꿔 원하는 값을 낼 수 있다.

뒷자리에 실수 하나를 통째로 적으려면 숫자 $0$ 부터 $9$ 말고도 더하기 부호, 빼기 부호, 소수점이 있어야 한다. 그래서 $10$ 개 숫자에 세 기호를 더한 13진법을 쓴다. 13진 전개 $0.7\thinspace\mathtt{B}\thinspace 2\thinspace\mathtt{C}\thinspace 5000\cdots$ 의 끝부분은 $-2.5000\cdots$ 로 읽히므로 이 수에서의 값은 $-2.5$ 다.

# 정의

13진법의 숫자를 $0,1,\dots,9$ 와 $\mathtt A,\mathtt B,\mathtt C$ 로 적고, $\mathtt A$ 를 $+$, $\mathtt B$ 를 $-$, $\mathtt C$ 를 소수점으로 읽는다. 실수 $x$ 의 소수부의 13진 전개에서 $\mathtt C$ 가 끝없이 이어지는 전개는 쓰지 않는다.

전개가 어느 자리부터 다음 꼴이면 $f(x)$ 는 그 끝부분을 십진수로 읽은 값이다.

$$
\mathtt A\thinspace d_1d_2\cdots d_k\thinspace\mathtt C\thinspace e_1e_2e_3\cdots\quad\text{또는}\quad\mathtt B\thinspace d_1d_2\cdots d_k\thinspace\mathtt C\thinspace e_1e_2e_3\cdots
$$

여기서 $d_i$ 와 $e_i$ 는 모두 $0$ 부터 $9$ 사이의 숫자다. 앞 꼴이면 $f(x)=+d_1\cdots d_k.e_1e_2\cdots$, 뒤 꼴이면 $f(x)=-d_1\cdots d_k.e_1e_2\cdots$ 다. 전개가 이런 꼴로 끝나지 않으면 $f(x)=0$ 이다. 이 $f$ 가 **Conway 13진 함수** 다[^1].

끝부분은 마지막으로 나오는 $\mathtt A$ 나 $\mathtt B$ 에서 시작한다. 직관 절의 수 뒤에 $\mathtt A1\mathtt C000\cdots$ 을 붙인 $0.7\mathtt B2\mathtt C5\mathtt A1\mathtt C000\cdots$ 에서는 끝부분이 $\mathtt A1\mathtt C000\cdots$ 이므로 값이 $1$ 이다.

# 성질

## 모든 구간에서 모든 값

임의의 열린 구간 $(a,b)$ 와 실수 $y$ 에 대해 $f(x)=y$ 인 $x\in(a,b)$ 가 있다.

증명의 요지. 13진 전개의 처음 $n$ 자리가 같은 수의 집합은 길이 $13^{-n}$ 인 구간이다. $n$ 을 크게 잡으면 이런 구간 하나가 $(a,b)$ 안에 들어간다. 그 처음 $n$ 자리 뒤에 $y$ 의 부호, 정수부, $\mathtt C$, 소수부를 이어 적은 수 $x$ 는 그 구간 안에 있고 $f(x)=y$ 다.

## 중간값 성질과 불연속

$f$ 는 중간값 성질을 갖는다. 두 점 $u\lt v$ 사이의 열린 구간에서 $f$ 가 모든 실수를 값으로 가지므로 $f(u)$ 와 $f(v)$ 사이의 값도 가진다.

$f$ 는 어느 점에서도 연속이 아니다. 점 $x$ 의 어떤 근방에서든 $f$ 가 $f(x)+1$ 을 값으로 가지므로 $f$ 의 값이 $f(x)$ 근처에 머물지 않는다. 같은 이유로 $f$ 는 어느 구간에서도 유계가 아니다.

## 거의 모든 점에서 0

$f(x)\ne 0$ 이려면 13진 전개의 어느 자리부터 $\mathtt A,\mathtt B,\mathtt C$ 가 나오지 않아야 한다. [Borel 정규수](normal-numbers.md)의 정리에 따르면 거의 모든 수의 13진 전개에서 각 숫자가 $1/13$ 의 빈도로 나오므로 $\mathtt C$ 가 끝없이 나온다. 그래서 Lebesgue [측도](measure.md)로 거의 모든 $x$ 에서 $f(x)=0$ 이다.

# 활용

- 중간값 정리의 역. 중간값 성질만으로는 연속성이 따라 나오지 않는다는 것을 모든 점에서 보이는 예다.
- Darboux 함수. 중간값 성질을 갖는 함수를 Darboux 함수(Darboux function)라 부른다. [평균값 정리](mean-value-theorem.md)의 Darboux 정리(Darboux's theorem)에 따라 도함수는 Darboux 함수다. 도함수는 연속점이 조밀하게 있어야 하므로, 연속점이 하나도 없는 $f$ 는 어떤 함수의 도함수도 아니다.

[^1]: G. Oman, "The converse of the intermediate value theorem: from Conway to Cantor to cosets and beyond", Missouri Journal of Mathematical Sciences 26 (2014), 134–150.

# 연관 문서

## 선수지식

- [중간값 정리](intermediate-value-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #topology
